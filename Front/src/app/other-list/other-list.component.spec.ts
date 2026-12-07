import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { OtherListComponent } from './other-list.component';

describe('OtherListComponent', () => {
  let component: OtherListComponent;
  let fixture: ComponentFixture<OtherListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [OtherListComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(OtherListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
