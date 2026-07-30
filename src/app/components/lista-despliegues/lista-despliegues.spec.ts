import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaDespliegues } from './lista-despliegues';

describe('ListaDespliegues', () => {
  let component: ListaDespliegues;
  let fixture: ComponentFixture<ListaDespliegues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaDespliegues],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaDespliegues);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
