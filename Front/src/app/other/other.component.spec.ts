import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { OtherComponent } from './other.component';
import { OtherListComponent } from '../other-list/other-list.component';

describe('OtherComponent', () => {
  let component: OtherComponent;
  let fixture: ComponentFixture<OtherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [OtherComponent, OtherListComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(OtherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
