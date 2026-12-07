import { EnvironmentProviders, NgModule, Provider } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, provideRouter, RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { BehaviorSubject, of, Subject } from 'rxjs';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

import { AuthService } from '../app/auth.service';
import { FirebaseService } from '../app/firebase.service';
import { OtherService } from '../app/other.service';
import { SkillServiceService } from '../app/skill-service.service';
import { UploadService } from '../app/upload.service';
import { CloudinaryService } from '../app/cloudinary.service';

/**
 * Offline stand-in for `firebase.auth()`, which some components call directly:
 * signed out, and nothing ever reaches the real backend.
 */
export function fakeAuth(user: any = null) {
  return {
    currentUser: user,
    onAuthStateChanged: (cb: (u: any) => void) => { cb(user); return () => {}; },
    signInWithEmailAndPassword: () => Promise.resolve({ user }),
    signOut: () => Promise.resolve(),
  };
}

const UI_MODULES = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,
  NoopAnimationsModule,
  MatToolbarModule,
  MatGridListModule,
  MatProgressBarModule,
  MatSnackBarModule,
  MatCardModule,
  MatCheckboxModule,
  MatInputModule,
  MatButtonModule,
  MatIconModule,
  MatSelectModule,
  MatListModule,
  MatTableModule,
  MatDividerModule,
  MatSlideToggleModule,
  MatDialogModule,
];

/** Same UI modules as AppModule, without Firebase or the real router config. */
@NgModule({ imports: UI_MODULES, exports: UI_MODULES })
export class TestUiModule {}

const sample = { title: 'Titre', content: 'Contenu', category: 'Essais', description: 'Description' };

export function mockFirebaseService() {
  return {
    poems: [],
    poemsSubject: new Subject<any[]>(),
    catSubject: new Subject<string[]>(),
    emitPoems() {},
    emitCats() {},
    savePoems() {},
    getPoems() {},
    getSinglePoem: () => Promise.resolve({ ...sample }),
    getSinglePoemHome: () => Promise.resolve({ ...sample }),
    getSingleSite: () => Promise.resolve({ ...sample }),
    createNewPoem() {},
    removePoem() {},
    uploadFile: () => Promise.resolve('https://example.test/file.jpg'),
    uploadAudio: () => Promise.resolve('https://example.test/file.mp3'),
    removePics() {},
    removeAudio() {},
  };
}

export function mockOtherService() {
  return {
    others: [],
    othersSubject: new Subject<any[]>(),
    catSubject: new Subject<string[]>(),
    emitOthers() {},
    emitCats() {},
    saveOthers() {},
    getOthers() {},
    getSingleOther: () => Promise.resolve({ ...sample }),
    createNewOther() {},
    removeOther() {},
    uploadFile: () => Promise.resolve('https://example.test/file.jpg'),
    uploadAudio: () => Promise.resolve('https://example.test/file.mp3'),
    removePics() {},
    removeAudio() {},
  };
}

export function mockSkillService() {
  return {
    skills: [],
    skillsSubject: new Subject<any[]>(),
    emitSkills() {},
    saveSkills() {},
    getSkills() {},
    getSingleSkill: () => Promise.resolve({ ...sample }),
    getSingleSkillHome: () => Promise.resolve({ ...sample }),
    createNewSkill() {},
    removeSkill: () => Promise.resolve(),
    uploadFile: () => Promise.resolve('https://example.test/file.jpg'),
    uploadAudio: () => Promise.resolve('https://example.test/file.mp3'),
    removePics() {},
    removeAudio() {},
  };
}

export function mockUploadService() {
  return {
    files: [],
    saveFile: () => Promise.resolve(),
    removeFile: () => Promise.resolve(),
    getDocs: () => Promise.resolve([]),
  };
}

export function mockCloudinaryService() {
  return {
    uploadFile: () => Promise.resolve('https://example.test/file.jpg'),
    uploadFileWithProgress: () => ({
      progress$: of(100),
      result: Promise.resolve({ secure_url: 'https://example.test/file.jpg' }),
    }),
    extractPublicId: () => '',
    deleteFile: () => Promise.resolve(),
  };
}

export function mockAngularFireAuth() {
  return { user: new BehaviorSubject(null), authState: new BehaviorSubject(null) };
}

export function mockAngularFireDatabase() {
  return {
    list: () => ({ push: () => Promise.resolve(), valueChanges: () => of([]) }),
    object: () => ({ valueChanges: () => of(null), update: () => Promise.resolve() }),
  };
}

/**
 * Providers shared by every component spec: fake data services and a
 * signed-out `firebase.auth()` (no network), an empty router, a route with
 * id 0, and dialog tokens.
 */
export function testProviders(): (Provider | EnvironmentProviders)[] {
  vi.spyOn(firebase, 'auth').mockReturnValue(fakeAuth() as any);
  return [
    provideRouter([]),
    provideHttpClient(),
    provideHttpClientTesting(),
    { provide: FirebaseService, useFactory: mockFirebaseService },
    { provide: OtherService, useFactory: mockOtherService },
    { provide: SkillServiceService, useFactory: mockSkillService },
    { provide: UploadService, useFactory: mockUploadService },
    { provide: CloudinaryService, useFactory: mockCloudinaryService },
    { provide: AngularFireAuth, useFactory: mockAngularFireAuth },
    { provide: AngularFireDatabase, useFactory: mockAngularFireDatabase },
    AuthService,
    {
      provide: ActivatedRoute,
      useValue: {
        snapshot: {
          params: { id: '0' },
          paramMap: convertToParamMap({ id: '0' }),
          queryParamMap: convertToParamMap({}),
        },
      },
    },
    { provide: MatDialogRef, useValue: { close() {} } },
    { provide: MAT_DIALOG_DATA, useValue: { ...sample } },
  ];
}

/**
 * In-memory stand-in for `firebase.database()`: records writes and serves
 * reads from `data`, so services can be tested without the real backend.
 */
export function fakeDatabase(data: Record<string, any> = {}) {
  const writes: { op: string; path: string; value?: any }[] = [];
  const get = (path: string) =>
    path.split('/').filter(Boolean).reduce((node, key) => (node == null ? null : node[key]), data as any) ?? null;
  const snapshot = (path: string) => ({ val: () => get(path) });
  const ref = (path = '/') => ({
    on: (_event: string, cb: (snap: any) => void) => cb(snapshot(path)),
    once: () => Promise.resolve(snapshot(path)),
    set: (value: any) => { writes.push({ op: 'set', path, value }); return Promise.resolve(); },
    update: (value: any) => { writes.push({ op: 'update', path, value }); return Promise.resolve(); },
    push: (value: any) => { writes.push({ op: 'push', path, value }); return Promise.resolve(); },
    remove: () => { writes.push({ op: 'remove', path }); return Promise.resolve(); },
  });
  return { ref, writes };
}
