import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { FormularioRegistro } from '../formulario-registro/formulario-registro';
import { ConstantPool } from '@angular/compiler';
import { BuscadorRegistros } from '../buscador-registros/buscador-registros';

@Component({
  selector: 'app-lista-wifi',
  standalone: true,
  imports: [CommonModule, FormularioRegistro, BuscadorRegistros],
  templateUrl: './lista-wifi.html',
  styleUrl: './lista-wifi.css'
})
export class ListaWifi implements OnInit {
  textoBuscar$ = signal('');
  registros$ = computed(() =>{ 
    const texto = this.textoBuscar$().trim().toLowerCase();
    return this.registrosService.registros$().filter(
      registros$ => registros$.categoria === 'wifi').filter(
      registros$ => registros$.nombre.toLowerCase().includes(texto));
    // console.log(`Tamaño de la LISTA NUEVA ${lista.length}`);
    // console.log(`Ultimo ID de la LISTA NUEVA ${lista[lista.length-1]?.id}`);
    
  });
  // registro$=signal<Registro[]>([]);
  // registros: Registro[] = [];

  constructor(private registrosService: RegistrosService) {}

  ngOnInit(): void {
    this.registrosService.obtenerPorCategoria('wifi').subscribe();
    // this.registrosService.obtenerPorCategoria('wifi').subscribe(datos => {
    //   console.log('Datos obtenidos:', datos);
    //   // this.registros = datos;
    //   this.registro$.set(datos);
    // });
  }
}