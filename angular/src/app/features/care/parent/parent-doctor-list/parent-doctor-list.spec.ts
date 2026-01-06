import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentDoctorList } from './parent-doctor-list';

describe('ParentDoctorList', () => {
  let component: ParentDoctorList;
  let fixture: ComponentFixture<ParentDoctorList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentDoctorList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentDoctorList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
