import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RappotProjetComponent } from './rapport-projet.component';

describe('RappotProjetComponent', () => {
  let component: RappotProjetComponent;
  let fixture: ComponentFixture<RappotProjetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RappotProjetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RappotProjetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
