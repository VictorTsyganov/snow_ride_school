import { provideHttpClient } from '@angular/common/http';
import { PLATFORM_ID, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ConfigService } from './config.service';

describe('ConfigService', () => {
  let service: ConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ConfigService,
        provideHttpClient(),
        provideZonelessChangeDetection(),
        { provide: PLATFORM_ID, useValue: 'browser' },
      ],
    });
    service = TestBed.inject(ConfigService);
  });

  it('joins same-origin base URLs with slash-prefixed media paths', () => {
    service.config.API_BASE_URL = '/';

    expect(service.setBackendEndpoint('/backend-media/projects_images/image.jpg'))
      .toBe('/backend-media/projects_images/image.jpg');
  });

  it('joins same-origin base URLs with API paths', () => {
    service.config.API_BASE_URL = '/';

    expect(service.setBackendEndpoint('api/projects/')).toBe('/api/projects/');
  });

  it('preserves absolute endpoint URLs', () => {
    service.config.API_BASE_URL = '/';

    expect(service.setBackendEndpoint('https://images.example/image.jpg'))
      .toBe('https://images.example/image.jpg');
  });
});
