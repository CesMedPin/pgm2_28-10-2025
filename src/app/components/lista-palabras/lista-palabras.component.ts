import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-palabras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-palabras.component.html',
  styleUrls: ['./lista-palabras.component.css']
})
export class ListaPalabrasComponent {
  @Input() palabras: string[] = [];
  @Output() eliminar = new EventEmitter<number>();
  @Output() editar = new EventEmitter<{ index: number; nuevaPalabra: string }>();

  palabraEditando: number | null = null;
  palabraTemporal: string = '';

  eliminarPalabra(index: number) {
    this.eliminar.emit(index);
  }

  activarEdicion(index: number, palabra: string) {
    this.palabraEditando = index;
    this.palabraTemporal = palabra;
  }

  guardarEdicion(index: number) {
    this.editar.emit({ index, nuevaPalabra: this.palabraTemporal });
    this.palabraEditando = null;
    this.palabraTemporal = '';
  }

  cancelarEdicion() {
    this.palabraEditando = null;
    this.palabraTemporal = '';
  }
}
