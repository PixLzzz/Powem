import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { AddPoemComponent } from './add-poem.component';

describe('AddPoemComponent', () => {
  let component: AddPoemComponent;
  let fixture: ComponentFixture<AddPoemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [AddPoemComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(AddPoemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
