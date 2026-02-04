import { Entity } from "../../../shared/domain/entities/entity";

export interface OrderEntityProps {
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export class OrderEntity extends Entity<OrderEntityProps> {
  constructor(props: OrderEntityProps, id?: string) {
    super(props, id);
  }

  updateName(name: string) {
    this.name = name;
  }

  updateUpdatedAt(updatedAt: Date) {
    this.updatedAt = updatedAt;
  }

  get name() {
    return this.props.name;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }

  set name(name: string) {
    this.props.name = name;
  }

  set createdAt(createdAt: Date) {
    this.props.createdAt = createdAt;
  }

  set updatedAt(updatedAt: Date) {
    this.props.updatedAt = updatedAt;
  }

  toDocument() {
    return {
      name: this.name,
      created_at: this.createdAt,
      updated_at: this.updatedAt,
    };
  }
}
