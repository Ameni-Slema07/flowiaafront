import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeManagerComponent } from './all-manager.component';

describe('AllManagerComponent', () => {
  let component: ListeManagerComponent;
  let fixture: ComponentFixture<ListeManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
