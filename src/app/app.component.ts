import { Component } from '@angular/core';
import { AgregarPalabraComponent } from './components/agregar-palabra/agregar-palabra.component';
import { ListaPalabrasComponent } from './components/lista-palabras/lista-palabras.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AgregarPalabraComponent, ListaPalabrasComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  palabras: string[] = [];

  // Agregar palabra nueva
  onPalabraAgregada(nueva: string) {
    this.palabras.push(nueva);
    this.palabras.sort();
  }

  // Eliminar palabra por índice
  onEliminarPalabra(index: number) {
    this.palabras.splice(index, 1);
  }

  // Editar palabra
  onEditarPalabra(data: { index: number; nuevaPalabra: string }) {
    const { index, nuevaPalabra } = data;
    if (nuevaPalabra.trim()) {
      this.palabras[index] = nuevaPalabra.trim();
      this.palabras.sort();
    }
  }
}
