import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignationProjetComponent } from './assignation-projet.component';

describe('AssignationProjetComponent', () => {
  let component: AssignationProjetComponent;
  let fixture: ComponentFixture<AssignationProjetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignationProjetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignationProjetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
