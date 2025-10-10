import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttentionProjetsComponent } from './attention-projets.component';

describe('AttentionProjetsComponent', () => {
  let component: AttentionProjetsComponent;
  let fixture: ComponentFixture<AttentionProjetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttentionProjetsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttentionProjetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
