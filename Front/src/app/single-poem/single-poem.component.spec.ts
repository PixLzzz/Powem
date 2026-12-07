import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { SinglePoemComponent } from './single-poem.component';

describe('SinglePoemComponent', () => {
  let component: SinglePoemComponent;
  let fixture: ComponentFixture<SinglePoemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [SinglePoemComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(SinglePoemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
