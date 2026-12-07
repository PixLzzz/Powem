import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { PoemHomeComponent } from './poem-home.component';

describe('PoemHomeComponent', () => {
  let component: PoemHomeComponent;
  let fixture: ComponentFixture<PoemHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [PoemHomeComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(PoemHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
