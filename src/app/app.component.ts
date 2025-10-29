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

  onPalabraAgregada(palabra: string) {
    this.palabras.push(palabra);
  }

  onPalabraEliminada(index: number) {
    this.palabras.splice(index, 1);
  }

  onPalabraEditada(event: { index: number, nuevaPalabra: string }) {
    this.palabras[event.index] = event.nuevaPalabra;
  }
}
