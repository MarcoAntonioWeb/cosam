import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenacerComponent } from './renacer.component';

describe('RenacerComponent', () => {
  let component: RenacerComponent;
  let fixture: ComponentFixture<RenacerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RenacerComponent]
    });
    fixture = TestBed.createComponent(RenacerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
