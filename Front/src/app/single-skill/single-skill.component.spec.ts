import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestUiModule, testProviders } from '../../testing/test-helpers';
import { SingleSkillComponent } from './single-skill.component';
import { UploadFormComponent } from '../uploads/upload-form/upload-form.component';
import { UploadListComponent } from '../uploads/upload-list/upload-list.component';

describe('SingleSkillComponent', () => {
  let component: SingleSkillComponent;
  let fixture: ComponentFixture<SingleSkillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestUiModule],
      declarations: [SingleSkillComponent, UploadFormComponent, UploadListComponent],
      providers: testProviders(),
    }).compileComponents();

    fixture = TestBed.createComponent(SingleSkillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
