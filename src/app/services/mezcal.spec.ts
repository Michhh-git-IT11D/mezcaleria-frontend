import { TestBed } from '@angular/core/testing';
import { Mezcal } from './mezcal';

describe('Mezcal', () => {
  let service: Mezcal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mezcal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
