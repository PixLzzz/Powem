import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import firebase from 'firebase/compat/app';

import { testProviders } from '../testing/test-helpers';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: testProviders() });
    service = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
  });

  afterEach(() => vi.restoreAllMocks());

  function signedIn(user: any) {
    vi.spyOn(firebase, 'auth').mockReturnValue({
      onAuthStateChanged: (cb: (u: any) => void) => { cb(user); return () => {}; },
    } as any);
  }

  it('lets a signed-in user through', async () => {
    signedIn({ uid: 'u1' });
    await expect(service.canActivate()).resolves.toBe(true);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('sends a visitor to the login page', async () => {
    signedIn(null);
    await expect(service.canActivate()).resolves.toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
