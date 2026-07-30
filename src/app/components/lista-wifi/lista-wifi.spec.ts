import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaWifi } from './lista-wifi';

describe('ListaWifi', () => {
  let component: ListaWifi;
  let fixture: ComponentFixture<ListaWifi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaWifi],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaWifi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
