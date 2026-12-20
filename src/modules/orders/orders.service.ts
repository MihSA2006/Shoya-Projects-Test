import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrdersDto, UpdateOrdersDto } from './orders.dto';

export interface OrdersItem {
  id: number;
  name: string;
  description: string | null;
  amount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class OrdersService {
  private items: OrdersItem[] = [
    {
      id: 1,
      name: 'Exemple orders #1',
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
    if (!item) throw new NotFoundException(`Orders #${id} introuvable`);
    return item;
  }

  create(dto: CreateOrdersDto) {
    if (this.items.some((i) => i.name.toLowerCase() === dto.name?.toLowerCase())) {
      throw new ConflictException(`Un élément orders nommé "${dto.name}" existe déjà`);
    }
    const now = new Date().toISOString();
    const item: OrdersItem = {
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

  replace(id: number, dto: CreateOrdersDto) {
    const item = this.findOne(id);
    item.name = dto.name;
    item.description = dto.description ?? null;
    item.amount = dto.amount ?? 0;
    item.updatedAt = new Date().toISOString();
    return item;
  }

  updatePartial(id: number, dto: UpdateOrdersDto) {
    const item = this.findOne(id);
    if (dto.name !== undefined) item.name = dto.name;
    if (dto.status !== undefined) item.status = dto.status;
    if (dto.amount !== undefined) item.amount = dto.amount;
    item.updatedAt = new Date().toISOString();
    return item;
  }

  remove(id: number) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) throw new NotFoundException(`Orders #${id} introuvable`);
    const [deleted] = this.items.splice(idx, 1);
    return { deleted: true, id: deleted.id };
  }
}
