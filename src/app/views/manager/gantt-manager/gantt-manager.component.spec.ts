import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GanttManagerComponent } from './gantt-manager.component';

describe('GanttManagerComponent', () => {
  let component: GanttManagerComponent;
  let fixture: ComponentFixture<GanttManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GanttManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GanttManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
