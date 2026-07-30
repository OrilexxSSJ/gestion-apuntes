import { Component, OnInit, signal, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { FormularioRegistro } from '../formulario-registro/formulario-registro';
import { BuscadorRegistros } from '../buscador-registros/buscador-registros';
@Component({
  selector: 'app-lista-despliegues',
  standalone: true,
  imports: [CommonModule, FormularioRegistro, BuscadorRegistros],
  templateUrl: './lista-despliegues.html',
  styleUrl: './lista-despliegues.css',
})
export class ListaDespliegues implements OnInit {
  textoBuscar$ = signal('');
  registros$ = computed(() => {
    const texto = this.textoBuscar$().trim().toLowerCase();
    return this.registrosService.registros$().filter(
      registros$ => registros$.categoria === 'despliegues').filter(
      registros$ => registros$.nombre.toLowerCase().includes(texto)
      );
  });
  // registro$=signal<Registro[]>([]);
  // registros: Registro[] = [];

  constructor(private registrosService: RegistrosService) {}

  ngOnInit(): void {
    this.registrosService.obtenerPorCategoria('despliegues').subscribe();
    // this.registrosService.obtenerPorCategoria('despliegues').subscribe(datos => {
    //   console.log('Datos obtenidos:', datos);
    //   // this.registros = datos;
    //   this.registro$.set(datos);
    // });
  }
}
