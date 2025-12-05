import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectProduct } from './select-product';

describe('SelectProduct', () => {
  let component: SelectProduct;
  let fixture: ComponentFixture<SelectProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
