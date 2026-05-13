import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { JoueurService } from './joueur.service';

describe('JoueurService', () => {
  let service: JoueurService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(JoueurService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
