import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProjectComponent } from './add-projet.component';

describe('AddProjetComponent', () => {
  let component: AddProjectComponent;
  let fixture: ComponentFixture<AddProjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddProjectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
