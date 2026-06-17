import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriaIgrejaComponent } from './historia-igreja.component';

describe('HistoriaIgrejaComponent', () => {
  let component: HistoriaIgrejaComponent;
  let fixture: ComponentFixture<HistoriaIgrejaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HistoriaIgrejaComponent]
    });
    fixture = TestBed.createComponent(HistoriaIgrejaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
