import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { SkillHomeComponent } from './skill-home.component';

describe('SkillHomeComponent', () => {
  let component: SkillHomeComponent;
  let fixture: ComponentFixture<SkillHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [SkillHomeComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(SkillHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
