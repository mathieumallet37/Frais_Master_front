import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulationResult } from './simulation-result';

describe('SimulationResult', () => {
  let component: SimulationResult;
  let fixture: ComponentFixture<SimulationResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimulationResult],
    }).compileComponents();

    fixture = TestBed.createComponent(SimulationResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
