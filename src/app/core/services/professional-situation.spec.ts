import { TestBed } from '@angular/core/testing';

import { ProfessionalSituation } from './professional-situation';

describe('ProfessionalSituation', () => {
  let service: ProfessionalSituation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfessionalSituation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
