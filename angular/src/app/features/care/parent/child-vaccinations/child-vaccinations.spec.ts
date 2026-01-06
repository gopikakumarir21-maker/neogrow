import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildVaccinations } from './child-vaccinations';

describe('ChildVaccinations', () => {
  let component: ChildVaccinations;
  let fixture: ComponentFixture<ChildVaccinations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildVaccinations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildVaccinations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
