import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrdersDto {
  @ApiProperty({ example: 'Élément orders', description: 'Nom principal de la ressource' })
  name: string;

  @ApiPropertyOptional({ example: 'Description détaillée pour orders', description: 'Description optionnelle' })
  description?: string;

  @ApiPropertyOptional({ example: 100, description: 'Montant ou valeur associée' })
  amount?: number;
}

export class UpdateOrdersDto {
  @ApiPropertyOptional({ example: 'Élément orders mis à jour', description: 'Nouveau nom' })
  name?: string;

  @ApiPropertyOptional({ example: 'active', enum: ['draft', 'active', 'archived'], description: 'Statut de la ressource' })
  status?: 'draft' | 'active' | 'archived';

  @ApiPropertyOptional({ example: 250, description: 'Nouvelle valeur' })
  amount?: number;
}

export class OrdersResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Élément orders' })
  name: string;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiProperty({ example: '2026-12-01T12:00:00.000Z' })
  createdAt: string;
}
