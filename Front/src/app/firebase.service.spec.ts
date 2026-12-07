import { TestBed } from '@angular/core/testing';
import firebase from 'firebase/compat/app';

import { fakeDatabase, mockCloudinaryService } from '../testing/test-helpers';
import { CloudinaryService } from './cloudinary.service';
import { FirebaseService } from './firebase.service';
import { Poem } from './models/poem.model';

describe('FirebaseService', () => {
  let service: FirebaseService;
  let db: ReturnType<typeof fakeDatabase>;

  beforeEach(() => {
    db = fakeDatabase({ Poems: [{ title: 'Premier', content: 'a', category: 'Essais' }] });
    vi.spyOn(firebase, 'database').mockReturnValue(db as any);
    TestBed.configureTestingModule({
      providers: [{ provide: CloudinaryService, useFactory: mockCloudinaryService }],
    });
    service = TestBed.inject(FirebaseService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('loads the poems from the database', () => {
    expect(service.poems.length).toBe(1);
    expect(service.poems[0].title).toBe('Premier');
  });

  it('appends a new poem and saves the whole list', () => {
    const poem = Object.assign(new Poem(), { title: 'Nouveau', content: 'b', category: '' });
    service.createNewPoem(poem);
    const write = db.writes.at(-1);
    expect(write).toMatchObject({ op: 'set', path: '/Poems' });
    expect(write.value.map((p: Poem) => p.title)).toEqual(['Premier', 'Nouveau']);
  });

  it('reads a single poem by id', async () => {
    await expect(service.getSinglePoem(0)).resolves.toMatchObject({ title: 'Premier' });
  });

  it('rejects an invalid id', async () => {
    await expect(service.getSinglePoem('../Site' as any)).rejects.toThrow('Invalid ID');
  });
});
