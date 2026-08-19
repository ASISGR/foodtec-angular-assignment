import { inject, Injectable } from '@angular/core';

import { items, itemPrices, itemSizes } from '../data/data';
import { PizzaItemState } from '../models/pizza.models';
import { PizzaStorageService } from './pizza-storage'

@Injectable({
  providedIn: 'root',
})
export class PizzaService {
  private readonly storageService = inject(
    PizzaStorageService,
  );

  getInitialPizzaItems(): PizzaItemState[] {
    return this.createInitialItems();
  }

  getPizzaItems(): PizzaItemState[] {
    const storedItems = this.storageService.load();

    if (storedItems) {
      return storedItems;
    }

    return this.createInitialItems();
  }

  private createInitialItems(): PizzaItemState[] {
    return items.map((item) => ({
      itemId: item.itemId,
      name: item.name,
      sizes: itemSizes.map((size) => {
        const price = itemPrices.find(
          (itemPrice) =>
            itemPrice.itemId === item.itemId &&
            itemPrice.sizeId === size.sizeId,
        );

        return {
          sizeId: size.sizeId,
          name: size.name,
          price: price?.price ?? 0,
          enabled: true,
        };
      }),
    }));
  }

  cloneItem(item: PizzaItemState): PizzaItemState {
    return {
      itemId: item.itemId,
      name: item.name,
      sizes: item.sizes.map((size) => ({
        sizeId: size.sizeId,
        name: size.name,
        price: size.price,
        enabled: size.enabled,
      })),
    };
  }

    saveItem(item: PizzaItemState): void {
        this.storageService.saveItem(
        this.cloneItem(item),
        );
    }
    saveItems(items: PizzaItemState[]): void {
        this.storageService.save(items);
    }  
}