import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { DialogFileComponent } from './dialog-file.component';

describe('DialogFileComponent', () => {
  let component: DialogFileComponent;
  let fixture: ComponentFixture<DialogFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [DialogFileComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(DialogFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
