import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaInstrucciones } from './lista-instrucciones';

describe('ListaInstrucciones', () => {
  let component: ListaInstrucciones;
  let fixture: ComponentFixture<ListaInstrucciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaInstrucciones],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaInstrucciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
