import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignerTacheComponent } from './assigner-tache.component';

describe('AssignerTacheComponent', () => {
  let component: AssignerTacheComponent;
  let fixture: ComponentFixture<AssignerTacheComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignerTacheComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignerTacheComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
