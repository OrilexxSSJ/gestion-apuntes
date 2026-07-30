import { Component, Input, signal, Output, EventEmitter} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistrosService } from '../../services/registros.services';
import { Registro } from '../../models/registro.models';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-formulario-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, DialogModule],
  templateUrl: './formulario-registro.html',
  styleUrl: './formulario-registro.css',
})
export class FormularioRegistro {

  @Input() registro?: Registro;
  @Input() categoriaActual: string = '';
  id: number | null = null;
  nombre: string = '';
  usuario: string = '';
  clave: string = '';
  direccion: string = '';
  notas: string = '';
  accion: 'agregar' | 'editar' | 'eliminar' = 'agregar';
  modalActivo: 'agregar' | 'editar' | 'eliminar' | null = null;
  idBuscar: number | null = null;
  // nombreBuscar: string | null = null;

  esVisible: boolean = false;

  @Output() registroGuardado = new EventEmitter<void>();

  abrirModal(tipo: 'agregar' | 'editar' | 'eliminar') {
    
    this.limpiarFormulario();
    this.esVisible = true;
    this.modalActivo = tipo;
    this.accion = tipo;
    console.log("abrir con registro", this.esVisible)
    console.log(this.modalActivo)
  }

  abrirModalConRegistro(tipo: 'editar' | 'eliminar', registro: Registro) {
  //this.limpiarFormulario();
  console.log(this.id)
  console.log(this.nombre)

  this.id = registro.id;
  this.nombre = registro.nombre;
  this.usuario = registro.usuario ?? '';
  this.clave = registro.clave ?? '';
  this.direccion = registro.direccion ?? '';
  this.notas = registro.notas ?? '';
  this.accion = tipo;
  this.modalActivo = tipo;
  this.esVisible = true;

  console.log('abrirModalConRegistro tipo=', tipo);
  console.log('modalActivo ahora=', this.modalActivo);
  console.log('id seleccionado ahora=', this.id);
}

onDialogVisibleChange(visible: boolean) {
  if (!visible) {
    this.modalActivo = null;
  }
}

  registroBuscado() {
    if (this.idBuscar == null){
      return;
    }

    const registro = this.registrosService.obtenerPorId(
      this.idBuscar,
      this.categoriaActual
    )

    if (!registro) {
      alert('No se encontró en registro con ese ID...')
    return;
    }

    this.id = registro?.id;
    this.nombre = registro.nombre;
    this.usuario = registro.usuario ?? '';
    this.clave = registro.clave ?? '';
    this.direccion = registro.direccion ?? '';
    this.notas = registro.notas ?? '';
    this.accion = 'editar';

    this.modalActivo = 'editar';
    this.esVisible = true;
  }

  registroEiminar() {
    if (this.idBuscar == null){
      return;
    }

    const registro = this.registrosService.obtenerPorId(
      this.idBuscar,
      this.categoriaActual
    )

    if (!registro) {
      alert('No se encontró en registro con ese ID...')
    return;
    }

    this.id = registro?.id;
    this.nombre = registro.nombre;
    this.usuario = registro.usuario ?? '';
    this.clave = registro.clave ?? '';
    this.direccion = registro.direccion ?? '';
    this.notas = registro.notas ?? '';
    this.accion = 'eliminar';

    this.modalActivo = 'eliminar';
    this.esVisible = true;
  }

  cerrarModal() {
    this.esVisible = false;
    this.limpiarFormulario();
  }

  constructor(private registrosService: RegistrosService) {}

  guardarRegistro() {
    const nuevoRegistro: Registro = {
      id: this.id ?? Date.now(),
      categoria: this.categoriaActual,
      nombre: this.nombre,
      usuario: this.usuario,
      clave: this.clave,
      direccion: this.direccion,
      notas: this.notas
    };

    if (this.id == null) {
      this.accion = 'agregar';
    } else {
      this.accion = 'editar';
    }

    // if (f.invalid){
    //   return;
    // }

    this.registrosService.tipoRegistro(this.accion, nuevoRegistro);
    // this.registrosService.guardarEnServidor(this.registrosService.registros$()).subscribe();
    this.registroGuardado.emit();

    this.limpiarFormulario();
  }

  eliminarRegistro() {
    if (this.id == null){
      return;
    }

    this.registrosService.tipoRegistro('eliminar', {
      id: this.id,
      categoria: this.categoriaActual,
      nombre: this.nombre,
    } as Registro)
    // this.registrosService.guardarEnServidor(this.registrosService.registros$()).subscribe();
    this.limpiarFormulario();
  }

  registroParaEditar(registro: Registro) {
    this.id = registro.id;
    this.nombre = registro.nombre ?? '';
    this.usuario = registro.usuario ?? '';
    this.clave = registro.clave ?? '';
    this.direccion = registro.direccion ?? '';
    this.notas = registro.notas ?? '';
    this.accion = 'editar';
  }

  limpiarFormulario() {
    this.id = null;
    this.idBuscar = null;
    this.nombre = '';
    this.usuario = '';
    this.clave = '';
    this.direccion = '';
    this.notas = '';
    this.accion = 'agregar';
  }
}
