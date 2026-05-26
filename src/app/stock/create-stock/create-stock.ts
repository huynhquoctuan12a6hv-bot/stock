import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Stock } from '../../model/stock';
import { StockService } from '../../service/stock-service';

@Component({
  selector: 'app-create-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-stock.html',
  styleUrl: './create-stock.css'
})
export class CreateStockComponent {
  public stock: Stock;
  public confirmed = false;
  public message: string | null = null;
  public exchanges = ['NYSE', 'NASDAQ', 'OTHER'];

  constructor(private stockService: StockService) {
    this.stock = new Stock('', '', 0, 0, 'NASDAQ');
  }

  setStockPrice(price: string): void {
    const parsedPrice = Number(price);
    this.stock.price = parsedPrice;
    this.stock.previousPrice = parsedPrice;
  }

  createStock(stockForm: NgForm): void {
    if (stockForm.valid) {
      const created = this.stockService.createStock(this.stock);

      if (created) {
        this.message = 'Successfully created stock with stock code: ' + this.stock.code;
        this.stock = new Stock('', '', 0, 0, 'NASDAQ');
        this.confirmed = false;

        stockForm.resetForm({
          name: '',
          code: '',
          price: 0,
          exchange: 'NASDAQ',
          confirmed: false
        });
      } else {
        this.message = 'Stock with stock code: ' + this.stock.code + ' already exists';
      }
    } else {
      console.error('Stock form is in an invalid state');
    }
  }
}