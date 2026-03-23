import { TestBed } from '@angular/core/testing';

import { MovieSevice } from './movie-sevice';

describe('MovieSevice', () => {
  let service: MovieSevice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MovieSevice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
