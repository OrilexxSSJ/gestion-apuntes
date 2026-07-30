import { Injectable, signal, Signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of} from 'rxjs';
import { map, tap} from 'rxjs/operators';
import { Registro } from '../models/registro.models';

@Injectable({ providedIn: 'root' })
export class RegistrosService {
  readonly registros$ = signal<Registro[]>([]);
  private cargado = false;

  constructor(private http: HttpClient) {}

  private cargarDatos(): Observable<Registro[]> {
    return this.http.get<Registro[]>('datos.txt');
  }

  guardarDatosMemoria(registros: Registro[]): void {
    this.registros$.set(registros);
    this.cargado = true;
  }

  obtenerPorCategoria(categoria: string): Observable<Registro[]> {
    if (this.cargado) {
      const registrosFiltrados = this.registros$().filter(r => r.categoria === categoria);
      // console.log('Leyendo desde la MEMORIA  ');
      return of(registrosFiltrados);
    }
    // console.log('Leyendo desde el ARCHIVO la primera vezz ');
    return this.cargarDatos().pipe(
      tap(registros => this.guardarDatosMemoria(registros)),
      map(registros => registros.filter(r => r.categoria === categoria))
    );
  }

  tipoRegistro(accion: 'agregar' | 'editar' | 'eliminar', registro: Registro): void {
    if (accion === 'agregar') {
      // console.log("ANTES DE AGREGAR");

      this.registros$.update(r => {
        const nuevaLista = [...r, registro];
        // console.log(`ÄGREGANDO`);
          return nuevaLista;
        });
    }

    if (accion === 'editar') {
      // console.log(`ANTES DE EDITAR`)
      this.registros$.update(r => 
        r.map(actual => 
        actual.id === registro.id
          ? { ...actual, ...registro }
          : actual
      )
    );
    // console.log(`EDITANDO`);
    return;
    }

    if (accion === 'eliminar') {
      // console.log(`ANTES DE ELIIMINAR`);
      this.registros$.update(r => r.filter(actual => actual.id !== registro.id))
      // console.log(`ELIMINANDO`);
    }
  }

  obtenerPorId(id: number, categoria: string): Registro | undefined {
    return this.registros$().find(registro =>
      registro.id === id && registro.categoria === categoria
    );
  }
  
  // buscarPorNombre(nombre: string, categoria: string): Registro | undefined {
  //   let buscar = this.registros$().filter(b =>
  //     b.nombre === nombre && b.categoria === categoria
  //   );
  // }

  // guardarEnServidor(registros: Registro[]): Observable<any> {
  //   return this.http.post('/api/datos', registros);
  // }

  descargarDatos(): void {
    const texto = JSON.stringify(this.registros$(), null, 2);
    const blob = new Blob([texto], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datos.txt';
    a.click();
    URL.revokeObjectURL(url);
  }
}