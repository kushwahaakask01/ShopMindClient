import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilltersDialog } from './fillters-dialog';

describe('FilltersDialog', () => {
  let component: FilltersDialog;
  let fixture: ComponentFixture<FilltersDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilltersDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilltersDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
