import { Component, OnInit, signal, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { FormularioRegistro } from '../formulario-registro/formulario-registro';
import { BuscadorRegistros } from '../buscador-registros/buscador-registros';

@Component({
  selector: 'app-lista-instrucciones',
  standalone: true,
  imports: [CommonModule, FormularioRegistro, BuscadorRegistros],
  templateUrl: './lista-instrucciones.html',
  styleUrl: './lista-instrucciones.css',
})
export class ListaInstrucciones implements OnInit {
  textoBuscar$ = signal('');
  registros$ = computed(() => {
    const texto = this.textoBuscar$().trim().toLowerCase();
    return this.registrosService.registros$().filter(
      registros$ => registros$.categoria === 'instrucciones').filter(
      registros$ => registros$.nombre.toLowerCase().includes(texto)
      )
  });
  // registro$=signal<Registro[]>([]);
  // registros: Registro[] = [];

  constructor(private registrosService: RegistrosService) {}

  ngOnInit(): void {
    this.registrosService.obtenerPorCategoria('instrucciones').subscribe();
    // this.registrosService.obtenerPorCategoria('instrucciones').subscribe(datos => {
    //   console.log('Datos obtenidos:', datos);
    //   // this.registros = datos;
    //   this.registro$.set(datos);
    // });
  }
}
