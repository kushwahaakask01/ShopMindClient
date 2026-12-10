import { Component, inject, viewChild } from '@angular/core';
import { ShopService } from '../../../core/shop-service';
import { MatDivider } from '@angular/material/divider';
import { MatListModule, MatSelectionList } from '@angular/material/list';
import { MatAnchor } from '@angular/material/button';
import { DialogRef } from '@angular/cdk/dialog';
import { FilterDialogResult } from '../../../shared/pagination.model';

@Component({
  selector: 'app-fillters-dialog',
  imports: [MatDivider, MatListModule, MatAnchor],
  templateUrl: './fillters-dialog.html',
  styleUrl: './fillters-dialog.css',
})
export class FilltersDialog {
  protected shopService = inject(ShopService);
  private dialogRef = inject(DialogRef<FilltersDialog>);

  private brandList = viewChild.required<MatSelectionList>('brandList');
  private typeList = viewChild.required<MatSelectionList>('typeList');

  applyFilters() {
    const selectedBrands = this.brandList().selectedOptions.selected.map((x) => x.value);
    const selectedTypes = this.typeList().selectedOptions.selected.map((x) => x.value);

    // this.dialogRef.close({
    //   selectedBrands,
    //   selectedTypes
    // })
  }
}
