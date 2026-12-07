import { TestBed } from '@angular/core/testing';
import firebase from 'firebase/compat/app';

import { fakeDatabase, mockCloudinaryService } from '../testing/test-helpers';
import { CloudinaryService } from './cloudinary.service';
import { Skill } from './models/skill.model';
import { SkillServiceService } from './skill-service.service';

describe('SkillServiceService', () => {
  let service: SkillServiceService;
  let db: ReturnType<typeof fakeDatabase>;

  beforeEach(() => {
    db = fakeDatabase({ Skills: [{ title: 'Skill', description: 'd', content: 'c' }] });
    vi.spyOn(firebase, 'database').mockReturnValue(db as any);
    TestBed.configureTestingModule({
      providers: [{ provide: CloudinaryService, useFactory: mockCloudinaryService }],
    });
    service = TestBed.inject(SkillServiceService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('loads the skills from the database', () => {
    expect(service.skills.map(s => s.title)).toEqual(['Skill']);
  });

  it('appends a new skill and saves the whole list', () => {
    service.createNewSkill(Object.assign(new Skill(), { title: 'Nouveau', description: 'd', content: 'c' }));
    const write = db.writes.at(-1);
    expect(write).toMatchObject({ op: 'set', path: '/Skills' });
    expect(write.value.length).toBe(2);
  });

  it('rejects an invalid id', async () => {
    await expect(service.getSingleSkill(-1)).rejects.toThrow('Invalid ID');
  });
});
