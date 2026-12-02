const fs = require('fs');
const path = require('path');

const MODULES_DIR = path.join(__dirname, 'src', 'modules');
const APP_MODULE_PATH = path.join(__dirname, 'src', 'app.module.ts');

const RESOURCE_POOL = [
  'orders',
  'invoices',
  'customers',
  'products',
  'wallets',
  'notifications',
  'subscriptions',
  'tickets',
  'shipments',
  'campaigns',
  'analytics',
  'coupons',
  'reviews',
  'webhooks',
  'settlements',
];

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function toCamel(str) {
  return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function toPascal(str) {
  return capitalize(toCamel(str));
}

function pickUniqueResource() {
  if (!fs.existsSync(MODULES_DIR)) {
    fs.mkdirSync(MODULES_DIR, { recursive: true });
  }
  const existing = new Set(fs.readdirSync(MODULES_DIR));

  for (const candidate of RESOURCE_POOL) {
    if (!existing.has(candidate)) {
      return candidate;
    }
  }

  let index = 1;
  while (existing.has(`feature-${index}`)) {
    index++;
  }
  return `feature-${index}`;
}

function generateDto(resource, pascal) {
  return `import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Create${pascal}Dto {
  @ApiProperty({ example: 'Élément ${resource}', description: 'Nom principal de la ressource' })
  name: string;

  @ApiPropertyOptional({ example: 'Description détaillée pour ${resource}', description: 'Description optionnelle' })
  description?: string;

  @ApiPropertyOptional({ example: 100, description: 'Montant ou valeur associée' })
  amount?: number;
}

export class Update${pascal}Dto {
  @ApiPropertyOptional({ example: 'Élément ${resource} mis à jour', description: 'Nouveau nom' })
  name?: string;

  @ApiPropertyOptional({ example: 'active', enum: ['draft', 'active', 'archived'], description: 'Statut de la ressource' })
  status?: 'draft' | 'active' | 'archived';

  @ApiPropertyOptional({ example: 250, description: 'Nouvelle valeur' })
  amount?: number;
}

export class ${pascal}ResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Élément ${resource}' })
  name: string;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiProperty({ example: '2026-12-01T12:00:00.000Z' })
  createdAt: string;
}

export class ${pascal}ErrorResponseDto {
  @ApiProperty({ example: 404, description: 'Code HTTP de l\\'erreur' })
  statusCode: number;

  @ApiProperty({ example: '${pascal} #99 introuvable', description: 'Message détaillé de l\\'erreur' })
  message: string;

  @ApiProperty({ example: 'Not Found', description: 'Type d\\'erreur HTTP' })
  error: string;
}
`;
}

function generateService(resource, pascal) {
  return `import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Create${pascal}Dto, Update${pascal}Dto } from './${resource}.dto';

export interface ${pascal}Item {
  id: number;
  name: string;
  description: string | null;
  amount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class ${pascal}Service {
  private items: ${pascal}Item[] = [
    {
      id: 1,
      name: 'Exemple ${resource} #1',
      description: 'Donnée initiale générée automatiquement',
      amount: 100,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
  private nextId = 2;

  findAll(status?: string, limit = 20) {
    const filtered = status ? this.items.filter((i) => i.status === status) : this.items;
    return filtered.slice(0, Number(limit) || 20);
  }

  findOne(id: number) {
    const item = this.items.find((i) => i.id === id);
    if (!item) throw new NotFoundException(\`${pascal} #\${id} introuvable\`);
    return item;
  }

  create(dto: Create${pascal}Dto) {
    if (this.items.some((i) => i.name.toLowerCase() === dto.name?.toLowerCase())) {
      throw new ConflictException(\`Un élément ${resource} nommé "\${dto.name}" existe déjà\`);
    }
    const now = new Date().toISOString();
    const item: ${pascal}Item = {
      id: this.nextId++,
      name: dto.name,
      description: dto.description ?? null,
      amount: dto.amount ?? 0,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    };
    this.items.push(item);
    return item;
  }

  replace(id: number, dto: Create${pascal}Dto) {
    const item = this.findOne(id);
    item.name = dto.name;
    item.description = dto.description ?? null;
    item.amount = dto.amount ?? 0;
    item.updatedAt = new Date().toISOString();
    return item;
  }

  updatePartial(id: number, dto: Update${pascal}Dto) {
    const item = this.findOne(id);
    if (dto.name !== undefined) item.name = dto.name;
    if (dto.status !== undefined) item.status = dto.status;
    if (dto.amount !== undefined) item.amount = dto.amount;
    item.updatedAt = new Date().toISOString();
    return item;
  }

  remove(id: number) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) throw new NotFoundException(\`${pascal} #\${id} introuvable\`);
    const [deleted] = this.items.splice(idx, 1);
    return { deleted: true, id: deleted.id };
  }
}
`;
}

function generateController(resource, pascal) {
  const tag = pascal;
  return `import { Body, Controller, Delete, Get, Headers, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiForbiddenResponse,
  ApiHeader,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Create${pascal}Dto, ${pascal}ErrorResponseDto, ${pascal}ResponseDto, Update${pascal}Dto } from './${resource}.dto';
import { ${pascal}Service } from './${resource}.service';

@ApiTags('${tag}')
@ApiBearerAuth()
@ApiHeader({ name: 'X-Tenant-Id', required: true, description: 'Identifiant du workspace / tenant', example: 'shoya-labs' })
@ApiHeader({ name: 'X-Request-Id', required: false, description: 'Identifiant de corrélation pour le suivi des logs', example: 'req-9f8e7d6c' })
@ApiUnauthorizedResponse({
  description: 'Jeton Bearer manquant, expiré ou invalide (401)',
  type: ${pascal}ErrorResponseDto,
  schema: { example: { statusCode: 401, message: 'Token JWT manquant ou invalide', error: 'Unauthorized' } },
})
@ApiForbiddenResponse({
  description: 'Droits insuffisants pour accéder à cette ressource (403)',
  type: ${pascal}ErrorResponseDto,
  schema: { example: { statusCode: 403, message: 'Accès refusé pour ce rôle', error: 'Forbidden' } },
})
@ApiInternalServerErrorResponse({
  description: 'Erreur interne inattendue du serveur (500)',
  type: ${pascal}ErrorResponseDto,
  schema: { example: { statusCode: 500, message: 'Erreur interne du serveur', error: 'Internal Server Error' } },
})
@Controller('${resource}')
export class ${pascal}Controller {
  constructor(private readonly service: ${pascal}Service) {}

  @Get()
  @ApiOperation({ summary: 'Lister les ${resource}', description: 'Retourne la liste paginée des ${resource} avec filtrage par statut.' })
  @ApiQuery({ name: 'status', required: false, description: 'Filtrer par statut (active, draft, archived)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre maximum de résultats' })
  @ApiResponse({ status: 200, description: 'Liste retournée avec succès', type: [${pascal}ResponseDto] })
  @ApiBadRequestResponse({
    description: 'Paramètres de requête invalides (400)',
    schema: { example: { statusCode: 400, message: 'Le paramètre limit doit être un entier positif', error: 'Bad Request' } },
  })
  findAll(
    @Headers('x-tenant-id') _tenantId?: string,
    @Query('status') status?: string,
    @Query('limit') limit?: string,
  ) {
    return this.service.findAll(status, limit ? Number(limit) : 20);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un élément ${resource} par ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément trouvé', type: ${pascal}ResponseDto })
  @ApiBadRequestResponse({
    description: 'Identifiant invalide (400)',
    schema: { example: { statusCode: 400, message: 'Validation failed (numeric string is expected)', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément ${resource} introuvable (404)',
    schema: { example: { statusCode: 404, message: '${pascal} #99 introuvable', error: 'Not Found' } },
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un nouvel élément ${resource}' })
  @ApiHeader({ name: 'Idempotency-Key', required: false, description: 'Clé d\\'idempotence pour éviter les doublons', example: 'idem-123456' })
  @ApiBody({ type: Create${pascal}Dto })
  @ApiResponse({ status: 201, description: 'Élément créé avec succès', type: ${pascal}ResponseDto })
  @ApiBadRequestResponse({
    description: 'Données du corps de requête invalides (400)',
    schema: { example: { statusCode: 400, message: 'Le champ name est obligatoire', error: 'Bad Request' } },
  })
  @ApiConflictResponse({
    description: 'Conflit : un élément avec ce nom existe déjà (409)',
    schema: { example: { statusCode: 409, message: 'Un élément ${resource} existe déjà', error: 'Conflict' } },
  })
  create(@Body() dto: Create${pascal}Dto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Remplacer complètement un élément ${resource}' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: Create${pascal}Dto })
  @ApiResponse({ status: 200, description: 'Élément remplacé', type: ${pascal}ResponseDto })
  @ApiBadRequestResponse({
    description: 'Données invalides (400)',
    schema: { example: { statusCode: 400, message: 'Données de remplacement invalides', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément ${resource} introuvable (404)',
    schema: { example: { statusCode: 404, message: '${pascal} #99 introuvable', error: 'Not Found' } },
  })
  replace(@Param('id', ParseIntPipe) id: number, @Body() dto: Create${pascal}Dto) {
    return this.service.replace(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour partiellement un élément ${resource}' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: Update${pascal}Dto })
  @ApiResponse({ status: 200, description: 'Élément mis à jour', type: ${pascal}ResponseDto })
  @ApiBadRequestResponse({
    description: 'Données invalides (400)',
    schema: { example: { statusCode: 400, message: 'Statut non autorisé', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément ${resource} introuvable (404)',
    schema: { example: { statusCode: 404, message: '${pascal} #99 introuvable', error: 'Not Found' } },
  })
  updatePartial(@Param('id', ParseIntPipe) id: number, @Body() dto: Update${pascal}Dto) {
    return this.service.updatePartial(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un élément ${resource}' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément supprimé', schema: { example: { deleted: true, id: 1 } } })
  @ApiNotFoundResponse({
    description: 'Élément ${resource} introuvable (404)',
    schema: { example: { statusCode: 404, message: '${pascal} #99 introuvable', error: 'Not Found' } },
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
`;
}

function generateModule(resource, pascal) {
  return `import { Module } from '@nestjs/common';
import { ${pascal}Controller } from './${resource}.controller';
import { ${pascal}Service } from './${resource}.service';

@Module({
  controllers: [${pascal}Controller],
  providers: [${pascal}Service],
})
export class ${pascal}Module {}
`;
}

function registerInAppModule(resource, pascal) {
  let content = fs.readFileSync(APP_MODULE_PATH, 'utf8');
  const importLine = `import { ${pascal}Module } from './modules/${resource}/${resource}.module';`;
  const moduleEntry = `    ${pascal}Module,`;

  if (!content.includes(importLine)) {
    content = content.replace(
      '// AUTO-GENERATED-IMPORTS',
      `${importLine}\n// AUTO-GENERATED-IMPORTS`
    );
  }

  if (!content.includes(moduleEntry)) {
    content = content.replace(
      '    // AUTO-GENERATED-MODULES',
      `${moduleEntry}\n    // AUTO-GENERATED-MODULES`
    );
  }

  fs.writeFileSync(APP_MODULE_PATH, content, 'utf8');
}

function main() {
  const resource = pickUniqueResource();
  const pascal = toPascal(resource);
  const targetDir = path.join(MODULES_DIR, resource);

  fs.mkdirSync(targetDir, { recursive: true });

  fs.writeFileSync(path.join(targetDir, `${resource}.dto.ts`), generateDto(resource, pascal), 'utf8');
  fs.writeFileSync(path.join(targetDir, `${resource}.service.ts`), generateService(resource, pascal), 'utf8');
  fs.writeFileSync(path.join(targetDir, `${resource}.controller.ts`), generateController(resource, pascal), 'utf8');
  fs.writeFileSync(path.join(targetDir, `${resource}.module.ts`), generateModule(resource, pascal), 'utf8');

  registerInAppModule(resource, pascal);

  console.log(`\nModule "${pascal}Module" généré avec succès dans src/modules/${resource}/`);
  console.log('Endpoints Swagger ajoutés :');
  console.log(`  - GET    /api/${resource}`);
  console.log(`  - GET    /api/${resource}/:id`);
  console.log(`  - POST   /api/${resource}`);
  console.log(`  - PUT    /api/${resource}/:id`);
  console.log(`  - PATCH  /api/${resource}/:id`);
  console.log(`  - DELETE /api/${resource}/:id\n`);
}

main();
