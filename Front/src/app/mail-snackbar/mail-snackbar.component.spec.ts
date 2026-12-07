import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { MailSnackbarComponent } from './mail-snackbar.component';

describe('MailSnackbarComponent', () => {
  let component: MailSnackbarComponent;
  let fixture: ComponentFixture<MailSnackbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [MailSnackbarComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(MailSnackbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
