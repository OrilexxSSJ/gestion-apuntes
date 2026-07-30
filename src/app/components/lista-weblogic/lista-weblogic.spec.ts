import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaWeblogic } from './lista-weblogic';

describe('ListaWeblogic', () => {
  let component: ListaWeblogic;
  let fixture: ComponentFixture<ListaWeblogic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaWeblogic],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaWeblogic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
