import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaNas } from './lista-nas';

describe('ListaNas', () => {
  let component: ListaNas;
  let fixture: ComponentFixture<ListaNas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaNas],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaNas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
