import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonComponent {

  // El texto que muestra el botón
  label = input<string>('');

  // El estilo visual: primary, secondary o danger
  variant = input<'primary' | 'secondary' | 'danger'>('primary');

  // El tamaño: pequeño, mediano o grande
  size = input<'sm' | 'md' | 'lg'>('md');

  // Si está bloqueado o no
  disabled = input<boolean>(false);

  // Si está cargando o no
  loading = input<boolean>(false);

  // Evento que emite cuando alguien hace clic
  clicked = output<void>();

  // Se ejecuta cuando alguien hace clic
  onClick() {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit();
    }
  }

  // Calcula las clases CSS según variant y size
  getClasses(): string {
    const base = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none';

    const sizes = {
      sm: 'px-3 py-1 text-sm',
      md: 'px-5 py-2 text-base',
      lg: 'px-7 py-3 text-lg'
    };

    const variants = {
      primary: 'bg-green-500 text-white hover:bg-green-400 disabled:opacity-50',
      secondary: 'bg-gray-600 text-white hover:bg-gray-500 disabled:opacity-50',
      danger: 'bg-red-600 text-white hover:bg-red-500 disabled:opacity-50'
    };

    return `${base} ${sizes[this.size()]} ${variants[this.variant()]}`;
  }
}