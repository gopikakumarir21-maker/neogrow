import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAppoinment } from './admin-appoinment';

describe('AdminAppoinment', () => {
  let component: AdminAppoinment;
  let fixture: ComponentFixture<AdminAppoinment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAppoinment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAppoinment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
