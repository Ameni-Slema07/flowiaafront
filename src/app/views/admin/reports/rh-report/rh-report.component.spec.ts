import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrReportComponent } from './rh-report.component';

describe('RhReportComponent', () => {
  let component: HrReportComponent;
  let fixture: ComponentFixture<HrReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HrReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
