import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetsAssignesComponent } from './projet-assign.component';

describe('ProjetAssignComponent', () => {
  let component: ProjetsAssignesComponent;
  let fixture: ComponentFixture<ProjetsAssignesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetsAssignesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjetsAssignesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
