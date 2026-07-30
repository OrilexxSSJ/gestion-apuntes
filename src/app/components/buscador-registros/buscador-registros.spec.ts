import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorRegistros } from './buscador-registros';

describe('BuscadorRegistros', () => {
  let component: BuscadorRegistros;
  let fixture: ComponentFixture<BuscadorRegistros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorRegistros],
    }).compileComponents();

    fixture = TestBed.createComponent(BuscadorRegistros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
