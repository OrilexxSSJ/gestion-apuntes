import { Component, OnInit, signal, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { FormularioRegistro } from '../formulario-registro/formulario-registro';
import { BuscadorRegistros } from '../buscador-registros/buscador-registros';

@Component({
  selector: 'app-lista-nas',
  standalone: true,
  imports: [CommonModule, FormularioRegistro, BuscadorRegistros],
  templateUrl: './lista-nas.html',
  styleUrl: './lista-nas.css',
})
export class ListaNas implements OnInit {
  textoBuscar$ = signal('');
  registros$ = computed(() => {
    const texto = this.textoBuscar$().trim().toLowerCase();
    return this.registrosService.registros$().filter(
      registros$ => registros$.categoria === 'nas').filter(
      registros$ => registros$.nombre.toLocaleLowerCase().includes(texto)
      );
  });
  // registro$=signal<Registro[]>([]);
  // registros: Registro[] = [];

  constructor(private registrosService: RegistrosService) {}

  ngOnInit(): void {
    this.registrosService.obtenerPorCategoria('nas').subscribe();
    // this.registrosService.obtenerPorCategoria('nas').subscribe(datos => {
    //   console.log('Datos obtenidos:', datos);
    //   // this.registros = datos;
    //   this.registro$.set(datos);
    // });
  }
}
