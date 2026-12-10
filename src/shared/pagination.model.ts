export type Pagination<T> = {
  pageIndex: number;
  pageSize: number;
  count: number;
  data: T[];
};

export interface FilterDialogResult {
  selectedBrands: string[];
  selectedTypes: string[];
}
