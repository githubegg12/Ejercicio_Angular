import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareaTdfComponent } from './tarea-tdf/tarea-tdf';
import { TareaFormComponent } from './tarea-form/tarea-form.component';
import { FormTareaComponent } from './form-tarea/form-tarea.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TareaTdfComponent, TareaFormComponent, FormTareaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myApp');

  crearTarea(evento: { titulo: string }) {
    console.log('Tarea creada desde componente reutilizable:', evento);
  }
}
