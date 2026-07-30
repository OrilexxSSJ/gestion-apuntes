import { Component, OnInit, signal, ViewChild, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { FormularioRegistro } from '../formulario-registro/formulario-registro';
import { BuscadorRegistros } from '../buscador-registros/buscador-registros';
import { DialogModule } from 'primeng/dialog'; 
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-lista-administradores',
  standalone: true,
  imports: [CommonModule, FormularioRegistro, BuscadorRegistros, DialogModule,ButtonModule],
  templateUrl: './lista-administradores.html',
  styleUrl: './lista-administradores.css',
})
export class ListaAdministradores implements OnInit {
  textoBuscar$ = signal('');
  registros$ = computed(() => {
    const texto = this.textoBuscar$().trim().toLowerCase();
    return this.registrosService.registros$().filter(
      registros$ => registros$.categoria === 'administradores').filter(
      registros$ => registros$.nombre.toLowerCase().includes(texto)
      )
  });
  // registro$=signal<Registro[]>([]);
  
  constructor(private registrosService: RegistrosService) {}
  // @ViewChild('formularioComponent') formularioComponent!: FormularioRegistro;

  ngOnInit(): void {
    this.registrosService.obtenerPorCategoria('administradores').subscribe();
  }

  // editarRegistro(registro: Registro) {
  //   // console.log('HACIENDO CLICK EN EDITAR')
  //   this.formularioComponent.abrirModalConRegistro('editar', registro);
  // }

  // eliminarRegistro(registro: Registro){
  //   // console.log('HACIENDO CLICK EN ELIMINAR')

  //   this.formularioComponent.abrirModalConRegistro('eliminar', registro);
  //   console.log(registro)
  // }
}

