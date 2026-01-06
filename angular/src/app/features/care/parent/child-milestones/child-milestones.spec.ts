import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildMilestones } from './child-milestones';

describe('ChildMilestones', () => {
  let component: ChildMilestones;
  let fixture: ComponentFixture<ChildMilestones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildMilestones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildMilestones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
