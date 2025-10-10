import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TacheCritiqueComponent } from './tache-critique.component';

describe('TacheCritiqueComponent', () => {
  let component: TacheCritiqueComponent;
  let fixture: ComponentFixture<TacheCritiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TacheCritiqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TacheCritiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
