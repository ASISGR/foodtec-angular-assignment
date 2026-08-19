import { Injectable } from '@angular/core';

import { PizzaItemState } from '../models/pizza.models';

@Injectable({
  providedIn: 'root',
})
export class PizzaStorageService {
  private readonly storageKey = 'foodtec-pizza-items';

  save(items: PizzaItemState[]): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(items),
    );
  }

  saveItem(item: PizzaItemState): void {
    const items = this.load() ?? [];

    const existingIndex = items.findIndex(
      (storedItem) => storedItem.itemId === item.itemId,
    );

    if (existingIndex === -1) {
      items.push(item);
    } else {
      items[existingIndex] = item;
    }

    this.save(items);
  }

  load(): PizzaItemState[] | null {
    const storedItems = localStorage.getItem(this.storageKey);

    if (!storedItems) {
      return null;
    }

    try {
      return JSON.parse(storedItems) as PizzaItemState[];
    } catch {
      return null;
    }
  }

  clear(): void {
    localStorage.removeItem(this.storageKey);
  }
}