import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, KeyValuePipe } from '@angular/common';
import { ButtonComponent, CardComponent, SelectComponent, SelectOption, TableComponent, TableColumn, TableAction } from 'ui-lib';
import { RickMortyService, ResourceType } from './rick-morty';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    KeyValuePipe,
    ButtonComponent,
    CardComponent,
    SelectComponent,
    TableComponent
  ],
  templateUrl: './app.html',
})
export class AppComponent implements OnInit {

  service = inject(RickMortyService);

  resourceOptions: SelectOption[] = [
    { label: 'Personajes', value: 'character' },
    { label: 'Episodios', value: 'episode' },
    { label: 'Lugares', value: 'location' },
  ];

  statusOptions: SelectOption[] = [
    { label: 'Vivo', value: 'alive' },
    { label: 'Muerto', value: 'dead' },
    { label: 'Desconocido', value: 'unknown' },
  ];

  selectedRow: Record<string, unknown> | null = null;
  modalOpen = false;

  get columns(): TableColumn[] {
    const resource = this.service.activeResource();
    if (resource === 'character') {
      return [
        { key: 'name', header: 'Nombre' },
        { key: 'status', header: 'Estado' },
        { key: 'species', header: 'Especie' },
      ];
    } else if (resource === 'episode') {
      return [
        { key: 'name', header: 'Nombre' },
        { key: 'air_date', header: 'Fecha' },
        { key: 'episode', header: 'Episodio' },
      ];
    } else {
      return [
        { key: 'name', header: 'Nombre' },
        { key: 'type', header: 'Tipo' },
        { key: 'dimension', header: 'Dimensión' },
      ];
    }
  }

  getTitle(): string {
    if (!this.selectedRow) return 'Detalle';
    const name = this.selectedRow['name'];
    return typeof name === 'string' ? name : 'Detalle';
  }

  getEntries(): { key: string; value: string }[] {
    if (!this.selectedRow) return [];
    return Object.entries(this.selectedRow)
      .filter(([key]) => key !== 'url' && key !== 'created' && key !== 'episode')
      .map(([key, value]) => {
        // Si el valor es un objeto, sacamos solo el nombre
        if (typeof value === 'object' && value !== null && 'name' in value) {
          return { key, value: (value as Record<string, unknown>)['name'] as string };
        }
        // Si es un array, lo convertimos a texto separado por comas
        if (Array.isArray(value)) {
          return { key, value: `${value.length} elementos` };
        }
        return { key, value: String(value) };
      });
  }

 ngOnInit() {
  // Establecemos el valor inicial del select de recurso
  this.service.activeResource.set('character');
  this.service.fetchData();
}

  onResourceChange(option: SelectOption) {
    this.service.setResource(option.value as ResourceType);
  }

  onStatusChange(option: SelectOption) {
    this.service.setStatus(option.value);
  }

  onAction(event: TableAction<unknown>) {
    if (event.action === 'view') {
      this.selectedRow = event.row as Record<string, unknown>;
      this.modalOpen = true;
    }
  }

  closeModal() {
    this.modalOpen = false;
    this.selectedRow = null;
  }
}