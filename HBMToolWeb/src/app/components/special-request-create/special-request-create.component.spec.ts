import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialRequestCreateComponent } from './special-request-create.component';

describe('SpecialRequestCreateComponent', () => {
  let component: SpecialRequestCreateComponent;
  let fixture: ComponentFixture<SpecialRequestCreateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpecialRequestCreateComponent]
    });
    fixture = TestBed.createComponent(SpecialRequestCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
