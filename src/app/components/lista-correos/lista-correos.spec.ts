import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCorreos } from './lista-correos';

describe('ListaCorreos', () => {
  let component: ListaCorreos;
  let fixture: ComponentFixture<ListaCorreos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCorreos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaCorreos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
