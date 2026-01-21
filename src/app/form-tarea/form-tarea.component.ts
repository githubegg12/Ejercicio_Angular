import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
    selector: 'app-form-tarea',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>
        Componente Reutilizable:
        <input formControlName="titulo" placeholder="Título tarea">
      </label>
      <button type="submit" [disabled]="form.invalid">Guardar</button>
      
      <div *ngIf="form.controls['titulo'].touched && form.controls['titulo'].invalid" style="color: red;">
         <small *ngIf="form.controls['titulo'].errors?.['required']">Requerido</small>
         <small *ngIf="form.controls['titulo'].errors?.['minlength']">Mínimo 3</small>
      </div>
    </form>
  `
})
export class FormTareaComponent {
    @Output() guardado = new EventEmitter<{ titulo: string }>();

    private fb = inject(FormBuilder);

    form = this.fb.group({
        titulo: ['', [Validators.required, Validators.minLength(3)]]
    });

    submit() {
        if (this.form.valid) {
            this.guardado.emit(this.form.value as { titulo: string });
            this.form.reset({ titulo: '' });
        }
    }
}
