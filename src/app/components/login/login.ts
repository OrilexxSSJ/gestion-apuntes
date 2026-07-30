import { Component, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  usuario = '';
  clave = '';

  constructor(private authService: AuthService, private router: Router) {
    effect(() => {
      if (this.authService.sesionIniciada()) {
        this.router.navigate(['/wifi']);
      }
    });
  }

  iniciarSesion(): void {
    // if (this.usuario == null || this.clave == null){
    //   return;
    // }
    this.authService.login(this.usuario, this.clave)
    // if (!ingresar ) {
    //   alert('No se pudo Iniciar Sesión');
    //   return;
    // }
  }

  cerrarSesion(): void {
    
  }
}
