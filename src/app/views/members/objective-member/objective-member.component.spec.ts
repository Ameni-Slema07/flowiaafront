import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectiveMemberComponent } from './objective-member.component';

describe('ObejctiveMemberComponent', () => {
  let component: ObjectiveMemberComponent;
  let fixture: ComponentFixture<ObjectiveMemberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectiveMemberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjectiveMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
