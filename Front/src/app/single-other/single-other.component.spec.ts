import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { SingleOtherComponent } from './single-other.component';

describe('SingleOtherComponent', () => {
  let component: SingleOtherComponent;
  let fixture: ComponentFixture<SingleOtherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [SingleOtherComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(SingleOtherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
