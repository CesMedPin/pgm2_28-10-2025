import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent]
    }).compileComponents();
  });

  it('debería crearse el componente', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('debería agregar una palabra al arreglo', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    
    const palabraPrueba = 'Hola';
    app.onPalabraAgregada(palabraPrueba);
    
    expect(app.palabras.length).toBe(1);
    expect(app.palabras[0]).toBe(palabraPrueba);
  });

});
