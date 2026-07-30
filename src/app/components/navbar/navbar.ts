import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.services';
import { RegistrosService } from '../../services/registros.services';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(
    private authService: AuthService, 
    private router: Router,
    private registroService: RegistrosService
  ){}

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/login'])
  }

  guardarCambios(): void {
    this.registroService.descargarDatos();
  }
}
