import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

// Define la forma de cada columna de la tabla
export interface TableColumn {
  key: string;    // El nombre del campo en los datos
  header: string; // El texto que ve el usuario en el encabezado
}

// Define la forma de cada acción que emite la tabla
export interface TableAction<T = unknown> {
  action: 'view' | 'delete'; // El tipo de acción
  row: T;                     // El registro completo
}

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TableComponent<T extends Record<string, unknown>> {

  // Las columnas que define el padre
  columns = input<TableColumn[]>([]);

  // Los datos que muestra la tabla
  rows = input<T[]>([]);

  // Si está cargando muestra skeleton
  loading = input<boolean>(false);

  // Mensaje cuando no hay datos
  emptyMessage = input<string>('No hay resultados');

  // Mensaje de error si falló la petición
  errorMessage = input<string | null>(null);

  // Emite cuando alguien hace clic en ver o eliminar
  actionTriggered = output<TableAction<T>>();

  // Se ejecuta cuando hacen clic en un botón de acción
  onAction(action: 'view' | 'delete', row: T) {
    this.actionTriggered.emit({ action, row });
  }

  // Obtiene el valor de una celda dado el key de la columna
  getCellValue(row: T, key: string): unknown {
    return row[key];
  }
}