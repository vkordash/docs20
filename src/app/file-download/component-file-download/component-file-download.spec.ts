import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentFileDownload } from './component-file-download';

describe('ComponentFileDownload', () => {
  let component: ComponentFileDownload;
  let fixture: ComponentFixture<ComponentFileDownload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentFileDownload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentFileDownload);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
