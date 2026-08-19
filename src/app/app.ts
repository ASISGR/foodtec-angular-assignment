import { Component } from '@angular/core';

import { PizzaMenu } from './components/pizza-menu/pizza-menu';

@Component({
  selector: 'app-root',
  imports: [PizzaMenu],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
