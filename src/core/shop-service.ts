import { httpResource } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { Pagination } from '../shared/pagination.model';
import { Product } from './product.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  selectedBrands = signal<string[]>([]);
  selectedTypes = signal<string[]>([]);

  readonly productResource = httpResource<Pagination<Product>>(
    () => `${environment.baseUrl}/Product/AllProducts?PageSize=10`,
  );

  readonly brandsResource = httpResource<string[]>(()=>`${environment.baseUrl}/Product/Brands`);
  readonly typesResource = httpResource<string[]>(()=>`${environment.baseUrl}/Product/Types`);

}
