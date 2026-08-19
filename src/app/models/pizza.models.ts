export interface Item {
  itemId: number;
  name: string;
}

export interface Size {
  sizeId: number;
  name: string;
}

export interface Price {
  itemId: number;
  sizeId: number;
  price: number;
}

export interface PizzaSizeState {
  sizeId: number;
  name: string;
  price: number;
  enabled: boolean;
}

export interface PizzaItemState {
  itemId: number;
  name: string;
  sizes: PizzaSizeState[];
}