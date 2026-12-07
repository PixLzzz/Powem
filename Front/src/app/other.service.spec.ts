import { TestBed } from '@angular/core/testing';
import firebase from 'firebase/compat/app';

import { fakeDatabase, mockCloudinaryService } from '../testing/test-helpers';
import { CloudinaryService } from './cloudinary.service';
import { Other } from './models/other.model';
import { OtherService } from './other.service';

describe('OtherService', () => {
  let service: OtherService;
  let db: ReturnType<typeof fakeDatabase>;

  beforeEach(() => {
    db = fakeDatabase({ Others: [{ title: 'Prose', content: 'a', category: 'Essais' }] });
    vi.spyOn(firebase, 'database').mockReturnValue(db as any);
    TestBed.configureTestingModule({
      providers: [{ provide: CloudinaryService, useFactory: mockCloudinaryService }],
    });
    service = TestBed.inject(OtherService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('loads the prose texts from the database', () => {
    expect(service.others.map(o => o.title)).toEqual(['Prose']);
  });

  it('appends a new text and saves the whole list', () => {
    service.createNewOther(Object.assign(new Other(), { title: 'Autre', content: 'b', category: '' }));
    const write = db.writes.at(-1);
    expect(write).toMatchObject({ op: 'set', path: '/Others' });
    expect(write.value.length).toBe(2);
  });

  it('removes a text', () => {
    service.removeOther(service.others[0]);
    expect(db.writes.at(-1)).toMatchObject({ op: 'set', path: '/Others', value: [] });
  });
});
