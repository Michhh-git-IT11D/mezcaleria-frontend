import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Formulario } from './pages/formulario/formulario';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Formulario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
