export interface OrderRepositoryInterface<T> {
  create(entity: T): Promise<T>;
}
