import { AbstractControl, ValidationErrors, ValidatorFn, AsyncValidatorFn } from '@angular/forms';
import { map, catchError, of, delay } from 'rxjs';
import { HttpClient } from '@angular/common/http';

// Validador sincrónico
export function noPalabrasProhibidas(...prohibidas: string[]): ValidatorFn {
    const lista = prohibidas.map(p => p.toLowerCase());
    return (control: AbstractControl): ValidationErrors | null => {
        const valor = (control.value ?? '').toLowerCase();
        const prohibida = lista.find(p => valor.includes(p));
        return prohibida ? { palabraProhibida: { palabra: prohibida } } : null;
    };
}

// Validador asíncrono
// Nota: Simulamos una llamada HTTP con of() y delay() ya que no tenemos un backend real configurado para esto en el ejercicio
export function tituloDisponibleValidator(http: HttpClient | null): AsyncValidatorFn {
    return (control: AbstractControl) => {
        if (!control.value) {
            return of(null);
        }
        // Simulación: 'titulo ocupado' ya existe
        const simulacionBackend = control.value === 'titulo ocupado';

        return of({ disponible: !simulacionBackend }).pipe(
            delay(1000), // Simula latencia de red
            map(res => (res.disponible ? null : { tituloOcupado: true })),
            catchError(() => of(null))
        );
    };
}
