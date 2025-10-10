import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SuiviProjetsComponent } from './suivi-projet.component';

describe('SuiviProjetsComponent', () => {
  let component: SuiviProjetsComponent;
  let fixture: ComponentFixture<SuiviProjetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuiviProjetsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SuiviProjetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
