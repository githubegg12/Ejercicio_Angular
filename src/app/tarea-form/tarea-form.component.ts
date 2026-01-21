import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { noPalabrasProhibidas, tituloDisponibleValidator } from '../validators/validators';

@Component({
    selector: 'app-tarea-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './tarea-form.component.html'
})
export class TareaFormComponent {
    private fb = inject(FormBuilder);

    form = this.fb.group({
        titulo: ['',
            [Validators.required, Validators.minLength(3), noPalabrasProhibidas('prohibido', 'malo')],
            [tituloDisponibleValidator(null)]
        ],
        descripcion: [''],
        completada: [false]
    });

    submit() {
        if (this.form.invalid) return;
        console.log('Guardando (RF):', this.form.value);
        this.form.reset({ titulo: '', descripcion: '', completada: false });
    }
}
