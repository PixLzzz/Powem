import { TestBed } from '@angular/core/testing';
import firebase from 'firebase/compat/app';

import { fakeDatabase, mockCloudinaryService } from '../testing/test-helpers';
import { CloudinaryService } from './cloudinary.service';
import { UploadService } from './upload.service';

describe('UploadService', () => {
  let service: UploadService;
  let db: ReturnType<typeof fakeDatabase>;

  beforeEach(() => {
    db = fakeDatabase({
      SkillFiles: { 3: { a: { name: 'doc.pdf', downloadURL: 'https://example.test/doc.pdf' }, b: { name: 'broken' } } },
    });
    vi.spyOn(firebase, 'database').mockReturnValue(db as any);
    TestBed.configureTestingModule({
      providers: [{ provide: CloudinaryService, useFactory: mockCloudinaryService }],
    });
    service = TestBed.inject(UploadService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('saves file metadata under the skill id', async () => {
    await service.saveFile(3, 'new.pdf', 'https://example.test/new.pdf');
    expect(db.writes.at(-1)).toEqual({
      op: 'push', path: '/SkillFiles/3', value: { name: 'new.pdf', downloadURL: 'https://example.test/new.pdf' },
    });
  });

  it('lists only the files that have a download URL', async () => {
    const files = await service.getDocs(3);
    expect(files.map(f => f.name)).toEqual(['doc.pdf']);
  });

  it('removes a file entry by name', async () => {
    await service.removeFile('doc.pdf', 3);
    expect(db.writes.at(-1)).toEqual({ op: 'remove', path: '/SkillFiles/3/a' });
  });
});
