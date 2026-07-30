import { Component, OnInit, signal, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { FormularioRegistro } from '../formulario-registro/formulario-registro';
import { BuscadorRegistros } from '../buscador-registros/buscador-registros';

@Component({
  selector: 'app-lista-correos',
  standalone: true,
  imports: [CommonModule, FormularioRegistro, BuscadorRegistros],
  templateUrl: './lista-correos.html',
  styleUrl: './lista-correos.css',
})
export class ListaCorreos implements OnInit {
  textoBuscar$ = signal('');
  registros$ = computed(() => {
    const texto = this.textoBuscar$().trim().toLowerCase();
    return this.registrosService.registros$().filter(
      registros$ => registros$.categoria === 'correos').filter(
      registros$ => registros$.nombre.toLowerCase().includes(texto)
      )
  });
  // registro$=signal<Registro[]>([]);
  // registros: Registro[] = [];

  constructor(private registrosService: RegistrosService) {}

  ngOnInit(): void {
    this.registrosService.obtenerPorCategoria('correos').subscribe();
    // this.registrosService.obtenerPorCategoria('correos').subscribe(datos => {
    //   console.log('Datos obtenidos:', datos);
    //   // this.registros = datos;
    //   this.registro$.set(datos);
    // });
  }
}
