import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentFileDownloadLink } from './component-file-download-link';

describe('ComponentFileDownloadLink', () => {
  let component: ComponentFileDownloadLink;
  let fixture: ComponentFixture<ComponentFileDownloadLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentFileDownloadLink]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentFileDownloadLink);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
