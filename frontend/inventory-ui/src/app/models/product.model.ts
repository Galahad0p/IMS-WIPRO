
export interface Product {
  id?: number;
  name: string;
  quantity: number;
  price: number;
  categoryId?: number | null;
  supplierId?: number | null;
}
