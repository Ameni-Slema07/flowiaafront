import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsSComponent } from './settings-s.component';

describe('SettingsSComponent', () => {
  let component: SettingsSComponent;
  let fixture: ComponentFixture<SettingsSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsSComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingsSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
