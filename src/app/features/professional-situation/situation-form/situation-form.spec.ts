import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SituationForm } from './situation-form';

describe('SituationForm', () => {
  let component: SituationForm;
  let fixture: ComponentFixture<SituationForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SituationForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SituationForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
