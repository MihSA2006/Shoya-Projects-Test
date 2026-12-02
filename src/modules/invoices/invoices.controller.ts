import { Body, Controller, Delete, Get, Headers, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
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
import { CreateInvoicesDto, InvoicesErrorResponseDto, InvoicesResponseDto, UpdateInvoicesDto } from './invoices.dto';
import { InvoicesService } from './invoices.service';

@ApiTags('Invoices')
@ApiBearerAuth()
@ApiHeader({ name: 'X-Tenant-Id', required: true, description: 'Identifiant du workspace / tenant', example: 'shoya-labs' })
@ApiHeader({ name: 'X-Request-Id', required: false, description: 'Identifiant de corrélation pour le suivi des logs', example: 'req-9f8e7d6c' })
@ApiUnauthorizedResponse({
  description: 'Jeton Bearer manquant, expiré ou invalide (401)',
  type: InvoicesErrorResponseDto,
  schema: { example: { statusCode: 401, message: 'Token JWT manquant ou invalide', error: 'Unauthorized' } },
})
@ApiForbiddenResponse({
  description: 'Droits insuffisants pour accéder à cette ressource (403)',
  type: InvoicesErrorResponseDto,
  schema: { example: { statusCode: 403, message: 'Accès refusé pour ce rôle', error: 'Forbidden' } },
})
@ApiInternalServerErrorResponse({
  description: 'Erreur interne inattendue du serveur (500)',
  type: InvoicesErrorResponseDto,
  schema: { example: { statusCode: 500, message: 'Erreur interne du serveur', error: 'Internal Server Error' } },
})
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly service: InvoicesService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les invoices', description: 'Retourne la liste paginée des invoices avec filtrage par statut.' })
  @ApiQuery({ name: 'status', required: false, description: 'Filtrer par statut (active, draft, archived)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre maximum de résultats' })
  @ApiResponse({ status: 200, description: 'Liste retournée avec succès', type: [InvoicesResponseDto] })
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
  @ApiOperation({ summary: 'Récupérer un élément invoices par ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément trouvé', type: InvoicesResponseDto })
  @ApiBadRequestResponse({
    description: 'Identifiant invalide (400)',
    schema: { example: { statusCode: 400, message: 'Validation failed (numeric string is expected)', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément invoices introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Invoices #99 introuvable', error: 'Not Found' } },
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un nouvel élément invoices' })
  @ApiHeader({ name: 'Idempotency-Key', required: false, description: 'Clé d\'idempotence pour éviter les doublons', example: 'idem-123456' })
  @ApiBody({ type: CreateInvoicesDto })
  @ApiResponse({ status: 201, description: 'Élément créé avec succès', type: InvoicesResponseDto })
  @ApiBadRequestResponse({
    description: 'Données du corps de requête invalides (400)',
    schema: { example: { statusCode: 400, message: 'Le champ name est obligatoire', error: 'Bad Request' } },
  })
  @ApiConflictResponse({
    description: 'Conflit : un élément avec ce nom existe déjà (409)',
    schema: { example: { statusCode: 409, message: 'Un élément invoices existe déjà', error: 'Conflict' } },
  })
  create(@Body() dto: CreateInvoicesDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Remplacer complètement un élément invoices' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: CreateInvoicesDto })
  @ApiResponse({ status: 200, description: 'Élément remplacé', type: InvoicesResponseDto })
  @ApiBadRequestResponse({
    description: 'Données invalides (400)',
    schema: { example: { statusCode: 400, message: 'Données de remplacement invalides', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément invoices introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Invoices #99 introuvable', error: 'Not Found' } },
  })
  replace(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateInvoicesDto) {
    return this.service.replace(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour partiellement un élément invoices' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: UpdateInvoicesDto })
  @ApiResponse({ status: 200, description: 'Élément mis à jour', type: InvoicesResponseDto })
  @ApiBadRequestResponse({
    description: 'Données invalides (400)',
    schema: { example: { statusCode: 400, message: 'Statut non autorisé', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément invoices introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Invoices #99 introuvable', error: 'Not Found' } },
  })
  updatePartial(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateInvoicesDto) {
    return this.service.updatePartial(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un élément invoices' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément supprimé', schema: { example: { deleted: true, id: 1 } } })
  @ApiNotFoundResponse({
    description: 'Élément invoices introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Invoices #99 introuvable', error: 'Not Found' } },
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
