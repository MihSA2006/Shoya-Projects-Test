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
`;
}

function generateService(resource, pascal) {
  return `import { Injectable, NotFoundException } from '@nestjs/common';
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
  return `import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Create${pascal}Dto, ${pascal}ResponseDto, Update${pascal}Dto } from './${resource}.dto';
import { ${pascal}Service } from './${resource}.service';

@ApiTags('${tag}')
@Controller('${resource}')
export class ${pascal}Controller {
  constructor(private readonly service: ${pascal}Service) {}

  @Get()
  @ApiOperation({ summary: 'Lister les ${resource}' })
  @ApiQuery({ name: 'status', required: false, description: 'Filtrer par statut (active, draft, archived)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre maximum de résultats' })
  @ApiResponse({ status: 200, description: 'Liste retournée avec succès', type: [${pascal}ResponseDto] })
  findAll(@Query('status') status?: string, @Query('limit') limit?: string) {
    return this.service.findAll(status, limit ? Number(limit) : 20);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un élément ${resource} par ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément trouvé', type: ${pascal}ResponseDto })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un nouvel élément ${resource}' })
  @ApiBody({ type: Create${pascal}Dto })
  @ApiResponse({ status: 201, description: 'Élément créé avec succès', type: ${pascal}ResponseDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: Create${pascal}Dto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Remplacer complètement un élément ${resource}' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: Create${pascal}Dto })
  @ApiResponse({ status: 200, description: 'Élément remplacé', type: ${pascal}ResponseDto })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  replace(@Param('id', ParseIntPipe) id: number, @Body() dto: Create${pascal}Dto) {
    return this.service.replace(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour partiellement un élément ${resource}' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: Update${pascal}Dto })
  @ApiResponse({ status: 200, description: 'Élément mis à jour', type: ${pascal}ResponseDto })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  updatePartial(@Param('id', ParseIntPipe) id: number, @Body() dto: Update${pascal}Dto) {
    return this.service.updatePartial(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un élément ${resource}' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément supprimé', schema: { example: { deleted: true, id: 1 } } })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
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
