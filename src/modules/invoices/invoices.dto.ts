import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInvoicesDto {
  @ApiProperty({ example: 'Élément invoices', description: 'Nom principal de la ressource' })
  name: string;

  @ApiPropertyOptional({ example: 'Description détaillée pour invoices', description: 'Description optionnelle' })
  description?: string;

  @ApiPropertyOptional({ example: 100, description: 'Montant ou valeur associée' })
  amount?: number;
}

export class UpdateInvoicesDto {
  @ApiPropertyOptional({ example: 'Élément invoices mis à jour', description: 'Nouveau nom' })
  name?: string;

  @ApiPropertyOptional({ example: 'active', enum: ['draft', 'active', 'archived'], description: 'Statut de la ressource' })
  status?: 'draft' | 'active' | 'archived';

  @ApiPropertyOptional({ example: 250, description: 'Nouvelle valeur' })
  amount?: number;
}

export class InvoicesResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Élément invoices' })
  name: string;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiProperty({ example: '2026-12-01T12:00:00.000Z' })
  createdAt: string;
}

export class InvoicesErrorResponseDto {
  @ApiProperty({ example: 404, description: 'Code HTTP de l\'erreur' })
  statusCode: number;

  @ApiProperty({ example: 'Invoices #99 introuvable', description: 'Message détaillé de l\'erreur' })
  message: string;

  @ApiProperty({ example: 'Not Found', description: 'Type d\'erreur HTTP' })
  error: string;
}
