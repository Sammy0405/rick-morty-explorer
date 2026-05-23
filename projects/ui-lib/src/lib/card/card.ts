import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardComponent {

  // El título que aparece en la parte superior de la card
  title = input<string>('');

  // El subtítulo es opcional, puede no existir
  subtitle = input<string | null>(null);

  // El estilo visual de la card
  elevation = input<'flat' | 'raised' | 'outlined'>('raised');

  // Evento que emite cuando alguien hace clic en el header
  headerClicked = output<void>();

  // Se ejecuta cuando hacen clic en el header
  onHeaderClick() {
    this.headerClicked.emit();
  }

  // Calcula las clases CSS según el elevation
  getCardClasses(): string {
    const base = 'rounded-xl overflow-hidden w-full';

    const elevations = {
      flat: 'bg-gray-800',
      raised: 'bg-gray-800 shadow-xl shadow-black/50',
      outlined: 'bg-transparent border-2 border-green-500'
    };

    return `${base} ${elevations[this.elevation()]}`;
  }
}