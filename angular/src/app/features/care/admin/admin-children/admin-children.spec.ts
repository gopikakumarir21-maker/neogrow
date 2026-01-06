import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminChildren } from './admin-children';

describe('AdminChildren', () => {
  let component: AdminChildren;
  let fixture: ComponentFixture<AdminChildren>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminChildren]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminChildren);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
