import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../service/stock-service';
import { StockItem } from '../stock-item/stock-item';
import { Stock } from '../../model/stock';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, StockItem],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css'
})
export class StockListComponent implements OnInit {
  stocks: Stock[] = [];

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.stocks = this.stockService.getStocks();
  }

  onToggleFavorite(stock: Stock): void {
    this.stockService.toggleFavorite(stock);
  }
}