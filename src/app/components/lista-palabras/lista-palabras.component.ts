import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Output() palabraEliminada = new EventEmitter<number>();
  @Output() palabraEditada = new EventEmitter<{ index: number, nuevaPalabra: string }>();

  palabraEnEdicion: number | null = null;
  palabraEditadaTemp: string = '';

  editar(i: number, palabra: string) {
    this.palabraEnEdicion = i;
    this.palabraEditadaTemp = palabra;
  }

  guardarEdicion(i: number) {
    if (this.palabraEditadaTemp.trim()) {
      this.palabraEditada.emit({ index: i, nuevaPalabra: this.palabraEditadaTemp.trim() });
      this.palabraEnEdicion = null;
    }
  }

  cancelarEdicion() {
    this.palabraEnEdicion = null;
  }

  eliminar(i: number) {
    this.palabraEliminada.emit(i);
  }
}
