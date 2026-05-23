import { Component, ChangeDetectionStrategy, input, output, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Interfaz que define la forma de cada opción del select
export interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './select.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SelectComponent {

  // La lista de opciones que muestra el select
  options = input<SelectOption[]>([]);

  // La etiqueta visible encima del select
  label = input<string>('');

  // El texto cuando no hay nada seleccionado
  placeholder = input<string>('Selecciona una opción');

  // Si está cargando
  loading = input<boolean>(false);

  // Si está bloqueado
  disabled = input<boolean>(false);

  // El valor seleccionado - model() permite two-way binding
  // Two-way binding significa que el valor se actualiza
  // tanto desde adentro como desde afuera del componente
  value = model<string | null>(null);

  // Emite la opción completa cuando cambia la selección
  selectionChange = output<SelectOption>();

  // Se ejecuta cuando el usuario cambia la selección
  onChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const selectedValue = select.value;

    // Actualizamos el valor del model
    this.value.set(selectedValue || null);

    // Buscamos la opción completa para emitirla
    const selectedOption = this.options().find(o => o.value === selectedValue);
    if (selectedOption) {
      this.selectionChange.emit(selectedOption);
    }
  }
}