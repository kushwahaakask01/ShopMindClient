import { Component, input } from '@angular/core';
import { Product } from '../../../core/product.model';
import { MatCard } from '@angular/material/card';
import { MatCardModule } from '@angular/material/card';
import { CurrencyPipe } from '@angular/common';
import { MatAnchor } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-product-item',
  imports: [MatCard, MatCardModule, CurrencyPipe, MatAnchor, MatIcon],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  public product_item = input.required<Product>();
}
