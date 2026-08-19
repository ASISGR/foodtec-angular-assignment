import { Component, inject } from '@angular/core';

import { PizzaService } from '../../services/pizza.service';
import { PizzaItemState } from '../../models/pizza.models';
import { PizzaItem } from '../pizza-item/pizza-item';

@Component({
  selector: 'app-pizza-menu',
  imports: [PizzaItem],
  templateUrl: './pizza-menu.html',
  styleUrl: './pizza-menu.css',
})
export class PizzaMenu {
  private readonly pizzaService = inject(PizzaService);

  readonly items: PizzaItemState[] =
    this.pizzaService.getPizzaItems();

  readonly initialItems: PizzaItemState[] =
    this.pizzaService.getInitialPizzaItems();

  activeItemId: number | null = null;

  toggleItem(itemId: number): void {
    this.activeItemId =
      this.activeItemId === itemId ? null : itemId;
  }

  getInitialItem(itemId: number): PizzaItemState {
    const item = this.initialItems.find(
      (item) => item.itemId === itemId,
    );

    if (!item) {
      throw new Error(
        `Initial item not found: ${itemId}`,
      );
    }

    return item;
  }

  onItemChanged(item: PizzaItemState): void {
    const itemIndex = this.items.findIndex(
      (currentItem) => currentItem.itemId === item.itemId,
    );

    if (itemIndex === -1) {
      return;
    }

    this.items[itemIndex] = item;

    this.pizzaService.saveItems(this.items);
  }
}