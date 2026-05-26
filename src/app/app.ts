import { Component } from '@angular/core';
import { StockListComponent } from './stock/stock-list/stock-list';
import { CreateStockComponent } from './stock/create-stock/create-stock';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StockListComponent, CreateStockComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Stock Market App';
}