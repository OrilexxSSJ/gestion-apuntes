import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaAdministradores } from './lista-administradores';

describe('ListaAdministradores', () => {
  let component: ListaAdministradores;
  let fixture: ComponentFixture<ListaAdministradores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaAdministradores],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaAdministradores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
