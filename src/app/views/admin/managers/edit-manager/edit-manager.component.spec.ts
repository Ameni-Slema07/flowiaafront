import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierManagerComponent } from './edit-manager.component';

describe('EditManagerComponent', () => {
  let component: ModifierManagerComponent;
  let fixture: ComponentFixture<ModifierManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifierManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifierManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
