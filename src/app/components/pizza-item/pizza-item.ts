import {
  Component,
  input,
  OnInit,
  output,
} from '@angular/core';

import { PizzaItemState } from '../../models/pizza.models';

@Component({
  selector: 'app-pizza-item',
  imports: [],
  templateUrl: './pizza-item.html',
  styleUrl: './pizza-item.css',
})
export class PizzaItem implements OnInit {
  readonly item = input.required<PizzaItemState>();

  readonly initialItem =
    input.required<PizzaItemState>();

  readonly isOpen = input(false);

  readonly toggle = output<void>();

  readonly changed = output<PizzaItemState>();

  currentItem!: PizzaItemState;

  ngOnInit(): void {
    this.currentItem = this.cloneItem(this.item());
  }

  private cloneItem(item: PizzaItemState): PizzaItemState {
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

  toggleSize(sizeId: number, enabled: boolean): void {
    const size = this.currentItem.sizes.find(
      (currentSize) => currentSize.sizeId === sizeId,
    );

    if (!size) {
      return;
    }

    size.enabled = enabled;

    if (!enabled) {
      size.price = 0;
    } else {
      const initialSize = this.initialItem().sizes.find(
        (initialSize) => initialSize.sizeId === sizeId,
      );

      if (initialSize) {
        size.price = initialSize.price;
      }
    }

    this.changed.emit(this.currentItem);
  }

  updatePrice(sizeId: number, value: string): void {
    const size = this.currentItem.sizes.find(
      (currentSize) => currentSize.sizeId === sizeId,
    );

    if (!size) {
      return;
    }

    const price = Number(value);

    if (Number.isNaN(price) || price < 0) {
      return;
    }

    size.price = price;

    this.changed.emit(this.currentItem);
  }

  onPriceInput(
    sizeId: number,
    event: Event,
  ): void {
    const input = event.target as HTMLInputElement;

    const sanitizedValue = input.value.replace(
      /[^0-9.]/g,
      '',
    );

    if (input.value !== sanitizedValue) {
      input.value = sanitizedValue;
    }

    this.updatePrice(sizeId, sanitizedValue);
  }

  hasChanges(): boolean {
    return (
      JSON.stringify(this.initialItem()) !==
      JSON.stringify(this.currentItem)
    );
  }

  undo(): void {
    this.currentItem = this.cloneItem(
      this.initialItem(),
    );

    this.changed.emit(this.currentItem);
  }
}