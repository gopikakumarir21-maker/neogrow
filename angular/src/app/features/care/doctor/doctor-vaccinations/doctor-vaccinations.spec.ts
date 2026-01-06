import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorVaccinations } from './doctor-vaccinations';

describe('DoctorVaccinations', () => {
  let component: DoctorVaccinations;
  let fixture: ComponentFixture<DoctorVaccinations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorVaccinations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorVaccinations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
