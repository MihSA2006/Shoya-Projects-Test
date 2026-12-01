import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateOrdersDto, OrdersResponseDto, UpdateOrdersDto } from './orders.dto';
import { OrdersService } from './orders.service';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les orders' })
  @ApiQuery({ name: 'status', required: false, description: 'Filtrer par statut (active, draft, archived)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre maximum de résultats' })
  @ApiResponse({ status: 200, description: 'Liste retournée avec succès', type: [OrdersResponseDto] })
  findAll(@Query('status') status?: string, @Query('limit') limit?: string) {
    return this.service.findAll(status, limit ? Number(limit) : 20);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un élément orders par ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément trouvé', type: OrdersResponseDto })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un nouvel élément orders' })
  @ApiBody({ type: CreateOrdersDto })
  @ApiResponse({ status: 201, description: 'Élément créé avec succès', type: OrdersResponseDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() dto: CreateOrdersDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Remplacer complètement un élément orders' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: CreateOrdersDto })
  @ApiResponse({ status: 200, description: 'Élément remplacé', type: OrdersResponseDto })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  replace(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateOrdersDto) {
    return this.service.replace(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour partiellement un élément orders' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiBody({ type: UpdateOrdersDto })
  @ApiResponse({ status: 200, description: 'Élément mis à jour', type: OrdersResponseDto })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  updatePartial(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrdersDto) {
    return this.service.updatePartial(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un élément orders' })
  @ApiParam({ name: 'id', type: Number, description: 'Identifiant unique' })
  @ApiResponse({ status: 200, description: 'Élément supprimé', schema: { example: { deleted: true, id: 1 } } })
  @ApiResponse({ status: 404, description: 'Élément introuvable' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
