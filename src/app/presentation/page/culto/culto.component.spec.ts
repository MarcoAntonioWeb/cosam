import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CultoComponent } from './culto.component';

describe('CultoComponent', () => {
  let component: CultoComponent;
  let fixture: ComponentFixture<CultoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CultoComponent]
    });
    fixture = TestBed.createComponent(CultoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
