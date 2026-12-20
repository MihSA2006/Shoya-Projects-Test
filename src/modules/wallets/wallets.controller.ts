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
import { CreateWalletsDto, WalletsErrorResponseDto, WalletsResponseDto, UpdateWalletsDto } from './wallets.dto';
import { WalletsService } from './wallets.service';

@ApiTags('Wallets')
@ApiBearerAuth()
@ApiHeader({ name: 'X-Tenant-Id', required: true, description: 'Identifiant du workspace / tenant', example: 'shoya-labs' })
@ApiHeader({ name: 'X-Request-Id', required: false, description: 'Identifiant de corrélation pour le suivi des logs', example: 'req-9f8e7d6c' })
@ApiUnauthorizedResponse({
  description: 'Jeton Bearer manquant, expiré ou invalide (401)',
  type: WalletsErrorResponseDto,
  schema: { example: { statusCode: 401, message: 'Token JWT manquant ou invalide', error: 'Unauthorized' } },
})
@ApiForbiddenResponse({
  description: 'Droits insuffisants pour accéder à cette ressource (403)',
  type: WalletsErrorResponseDto,
  schema: { example: { statusCode: 403, message: 'Accès refusé pour ce rôle', error: 'Forbidden' } },
})
@ApiInternalServerErrorResponse({
  description: 'Erreur interne inattendue du serveur (500)',
  type: WalletsErrorResponseDto,
  schema: { example: { statusCode: 500, message: 'Erreur interne du serveur', error: 'Internal Server Error' } },
})
@Controller('wallets')
export class WalletsController {
  constructor(private readonly service: WalletsService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les wallets', description: 'Retourne la liste paginée des wallets avec filtrage par statut.' })
  @ApiQuery({ name: 'status', required: false, description: 'Filtrer par statut (active, draft, archived)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre maximum de résultats' })
  @ApiResponse({ status: 200, description: 'Liste retournée avec succès', type: [WalletsResponseDto] })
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
  @ApiOperation({ summary: 'Récupérer un élément wallets par ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément trouvé', type: WalletsResponseDto })
  @ApiBadRequestResponse({
    description: 'Identifiant invalide (400)',
    schema: { example: { statusCode: 400, message: 'Validation failed (numeric string is expected)', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément wallets introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Wallets #99 introuvable', error: 'Not Found' } },
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un nouvel élément wallets' })
  @ApiHeader({ name: 'Idempotency-Key', required: false, description: 'Clé d\'idempotence pour éviter les doublons', example: 'idem-123456' })
  @ApiBody({ type: CreateWalletsDto })
  @ApiResponse({ status: 201, description: 'Élément créé avec succès', type: WalletsResponseDto })
  @ApiBadRequestResponse({
    description: 'Données du corps de requête invalides (400)',
    schema: { example: { statusCode: 400, message: 'Le champ name est obligatoire', error: 'Bad Request' } },
  })
  @ApiConflictResponse({
    description: 'Conflit : un élément avec ce nom existe déjà (409)',
    schema: { example: { statusCode: 409, message: 'Un élément wallets existe déjà', error: 'Conflict' } },
  })
  create(@Body() dto: CreateWalletsDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Remplacer complètement un élément wallets' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: CreateWalletsDto })
  @ApiResponse({ status: 200, description: 'Élément remplacé', type: WalletsResponseDto })
  @ApiBadRequestResponse({
    description: 'Données invalides (400)',
    schema: { example: { statusCode: 400, message: 'Données de remplacement invalides', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément wallets introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Wallets #99 introuvable', error: 'Not Found' } },
  })
  replace(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateWalletsDto) {
    return this.service.replace(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour partiellement un élément wallets' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: UpdateWalletsDto })
  @ApiResponse({ status: 200, description: 'Élément mis à jour', type: WalletsResponseDto })
  @ApiBadRequestResponse({
    description: 'Données invalides (400)',
    schema: { example: { statusCode: 400, message: 'Statut non autorisé', error: 'Bad Request' } },
  })
  @ApiNotFoundResponse({
    description: 'Élément wallets introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Wallets #99 introuvable', error: 'Not Found' } },
  })
  updatePartial(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateWalletsDto) {
    return this.service.updatePartial(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un élément wallets' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément supprimé', schema: { example: { deleted: true, id: 1 } } })
  @ApiNotFoundResponse({
    description: 'Élément wallets introuvable (404)',
    schema: { example: { statusCode: 404, message: 'Wallets #99 introuvable', error: 'Not Found' } },
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
