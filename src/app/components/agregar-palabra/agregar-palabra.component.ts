import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar-palabra',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agregar-palabra.component.html',
  styleUrls: ['./agregar-palabra.component.css']
})
export class AgregarPalabraComponent {

  nuevaPalabra: string = '';

  @Output() palabraAgregada = new EventEmitter<string>();

  agregarPalabra(): void {
    if (this.nuevaPalabra.trim()) {
      this.palabraAgregada.emit(this.nuevaPalabra.trim());
      this.nuevaPalabra = '';
    }
  }
}
