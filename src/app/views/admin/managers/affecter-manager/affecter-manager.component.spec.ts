import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffecterManagerComponent } from './affecter-manager.component';

describe('AffecterManagerComponent', () => {
  let component: AffecterManagerComponent;
  let fixture: ComponentFixture<AffecterManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AffecterManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AffecterManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
