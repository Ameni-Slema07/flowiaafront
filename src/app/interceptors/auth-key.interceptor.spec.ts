import { TestBed } from '@angular/core/testing';
import { HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { authKeyInterceptor } from './auth-key.interceptor';
import { of } from 'rxjs';
import { LocalStorageService } from '../services/local-storage.service';

describe('authKeyInterceptor (class-based)', () => {
  let interceptor: authKeyInterceptor;
  let storageServiceSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(() => {
    // Création d’un mock pour LocalStorageService
    const spy = jasmine.createSpyObj('LocalStorageService', ['get']);

    TestBed.configureTestingModule({
      providers: [
        { provide: LocalStorageService, useValue: spy },
        authKeyInterceptor
      ],
    });

    interceptor = TestBed.inject(authKeyInterceptor);
    storageServiceSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should add Authorization header if token exists', (done) => {
    const mockToken = '123456789';
    storageServiceSpy.get.and.returnValue(mockToken);

    const req = new HttpRequest('GET', '/api/test');
    const next: any = {
      handle: (request: HttpRequest<any>) => {
        expect(request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
        return of(new HttpResponse({ status: 200 }));
      },
    };

    interceptor.intercept(req, next).subscribe(() => done());
  });

  it('should not add Authorization header if no token', (done) => {
    storageServiceSpy.get.and.returnValue(null);

    const req = new HttpRequest('GET', '/api/test');
    const next: any = {
      handle: (request: HttpRequest<any>) => {
        expect(request.headers.has('Authorization')).toBeFalse();
        return of(new HttpResponse({ status: 200 }));
      },
    };

    interceptor.intercept(req, next).subscribe(() => done());
  });
});
