import { TestBed } from '@angular/core/testing';

import { TaxSimulation } from './tax-simulation';

describe('TaxSimulation', () => {
  let service: TaxSimulation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaxSimulation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
