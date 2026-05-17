import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SituationList } from './situation-list';

describe('SituationList', () => {
  let component: SituationList;
  let fixture: ComponentFixture<SituationList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SituationList],
    }).compileComponents();

    fixture = TestBed.createComponent(SituationList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
