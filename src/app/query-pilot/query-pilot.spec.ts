import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueryPilot } from './query-pilot';

describe('QueryPilot', () => {
  let component: QueryPilot;
  let fixture: ComponentFixture<QueryPilot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QueryPilot],
    }).compileComponents();

    fixture = TestBed.createComponent(QueryPilot);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
