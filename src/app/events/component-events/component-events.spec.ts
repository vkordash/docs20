import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentEvents } from './component-events';

describe('ComponentEvents', () => {
  let component: ComponentEvents;
  let fixture: ComponentFixture<ComponentEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
