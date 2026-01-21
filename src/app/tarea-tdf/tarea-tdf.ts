import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarea-tdf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarea-tdf.html',
  styleUrl: './tarea-tdf.css',
})
export class TareaTdfComponent {
  tarea = { titulo: '' };

  guardar() {
    console.log('Guardando tarea (TDF):', this.tarea);
  }
}
