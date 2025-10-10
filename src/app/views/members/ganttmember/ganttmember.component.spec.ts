import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GanttmemberComponent } from './ganttmember.component';

describe('GanttmemberComponent', () => {
  let component: GanttmemberComponent;
  let fixture: ComponentFixture<GanttmemberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GanttmemberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GanttmemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
