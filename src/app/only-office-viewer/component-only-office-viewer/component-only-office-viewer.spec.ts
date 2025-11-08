import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentOnlyOfficeViewer } from './component-only-office-viewer';

describe('ComponentOnlyOfficeViewer', () => {
  let component: ComponentOnlyOfficeViewer;
  let fixture: ComponentFixture<ComponentOnlyOfficeViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentOnlyOfficeViewer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentOnlyOfficeViewer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
