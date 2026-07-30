import { Injectable, signal } from '@angular/core';
import { RegistrosService } from './registros.services';

@Injectable({ providedIn: 'root' })
export class AuthService {
  sesionIniciada = signal(false);

  constructor(private registrosService: RegistrosService) {}

  login(usuario: string, clave: string): void {
    this.registrosService.obtenerPorCategoria('usuarios').subscribe(usuarios => {
      const existe = usuarios.some(u => u.usuario === usuario && u.clave === clave);
      this.sesionIniciada.set(existe);
    });
  }

  logout(): void {
    this.sesionIniciada.set(false);
  }
}