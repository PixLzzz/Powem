import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { DialogSkillComponent } from './dialog-skill.component';

describe('DialogSkillComponent', () => {
  let component: DialogSkillComponent;
  let fixture: ComponentFixture<DialogSkillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [DialogSkillComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(DialogSkillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
