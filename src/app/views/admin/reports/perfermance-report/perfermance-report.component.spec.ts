import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfermanceReportComponent } from './perfermance-report.component';

describe('PerfermanceReportComponent', () => {
  let component: PerfermanceReportComponent;
  let fixture: ComponentFixture<PerfermanceReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfermanceReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfermanceReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
