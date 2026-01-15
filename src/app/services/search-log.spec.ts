import { TestBed } from '@angular/core/testing';

import { SearchLog } from './search-log';

describe('SearchLog', () => {
  let service: SearchLog;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchLog);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
