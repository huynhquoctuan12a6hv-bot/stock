import { Component, Input, EventEmitter, Output } from '@angular/core';
import { Stock } from '../../model/stock';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-item.html',
  styleUrls: ['./stock-item.css']
})
export class StockItem {
  @Input() stock!: Stock;
  @Output() toggleFavorite = new EventEmitter<Stock>();

  onToggleFavorite() {
    this.toggleFavorite.emit(this.stock);
  }
}