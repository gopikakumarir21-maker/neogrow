import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorMilestone } from './doctor-milestone';

describe('DoctorMilestone', () => {
  let component: DoctorMilestone;
  let fixture: ComponentFixture<DoctorMilestone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorMilestone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorMilestone);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
