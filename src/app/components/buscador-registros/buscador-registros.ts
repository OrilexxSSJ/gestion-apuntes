import { Component, model} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador-registros',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './buscador-registros.html',
  styleUrl: './buscador-registros.css',
})
export class BuscadorRegistros {
  texto = model('');
}
