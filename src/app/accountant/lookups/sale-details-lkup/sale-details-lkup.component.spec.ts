import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaleDetailsLkupComponent } from './sale-details-lkup.component';

describe('SaleDetailsLkupComponent', () => {
  let component: SaleDetailsLkupComponent;
  let fixture: ComponentFixture<SaleDetailsLkupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaleDetailsLkupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SaleDetailsLkupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
