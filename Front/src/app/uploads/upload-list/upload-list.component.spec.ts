import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../../testing/test-helpers';
import { UploadListComponent } from './upload-list.component';

describe('UploadListComponent', () => {
  let component: UploadListComponent;
  let fixture: ComponentFixture<UploadListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [UploadListComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(UploadListComponent);
    component = fixture.componentInstance;
    component.file = new File(['x'], 'x.txt');
    component.id = 0;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
