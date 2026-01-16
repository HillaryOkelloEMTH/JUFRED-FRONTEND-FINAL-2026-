import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailysalesLinechartComponent } from './dailysales-linechart.component';

describe('DailysalesLinechartComponent', () => {
  let component: DailysalesLinechartComponent;
  let fixture: ComponentFixture<DailysalesLinechartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DailysalesLinechartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DailysalesLinechartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
