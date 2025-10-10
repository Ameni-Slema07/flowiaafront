import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportMemberComponent } from './rapport-member.component';

describe('RapportMemberComponent', () => {
  let component: RapportMemberComponent;
  let fixture: ComponentFixture<RapportMemberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportMemberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RapportMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
