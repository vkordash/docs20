import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentListDocs } from './component-list-docs';

describe('ComponentListDocs', () => {
  let component: ComponentListDocs;
  let fixture: ComponentFixture<ComponentListDocs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentListDocs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentListDocs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
