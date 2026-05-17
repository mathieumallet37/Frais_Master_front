import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SituationDetail } from './situation-detail';

describe('SituationDetail', () => {
  let component: SituationDetail;
  let fixture: ComponentFixture<SituationDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SituationDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(SituationDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
