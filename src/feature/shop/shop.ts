import { Component, inject } from '@angular/core';
import { ShopService } from '../../core/shop-service';
import { ProductItem } from './product-item/product-item';
import { MatDialog } from '@angular/material/dialog';
import { FilltersDialog } from './fillters-dialog/fillters-dialog';
import { MatAnchor } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { FilterDialogResult } from '../../shared/pagination.model';

@Component({
  selector: 'app-shop',
  imports: [ProductItem, MatAnchor, MatIcon],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {
  protected shopService = inject(ShopService);
  private dialogService = inject(MatDialog);

  openFiltersDialog() {
    const dialogRef = this.dialogService.open(FilltersDialog, {
      width: '500px',
      height: '500px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log(result);
      }
    });
  }
}
