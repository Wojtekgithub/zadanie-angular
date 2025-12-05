import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyFirstForm } from './my-first-form';

describe('MyFirstForm', () => {
  let component: MyFirstForm;
  let fixture: ComponentFixture<MyFirstForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyFirstForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyFirstForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
