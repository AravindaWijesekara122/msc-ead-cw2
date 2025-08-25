import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialRequestUpdateComponent } from './special-request-update.component';

describe('SpecialRequestUpdateComponent', () => {
  let component: SpecialRequestUpdateComponent;
  let fixture: ComponentFixture<SpecialRequestUpdateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpecialRequestUpdateComponent]
    });
    fixture = TestBed.createComponent(SpecialRequestUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
