# 🛸 Rick & Morty Explorer — UI Component Library

Proyecto desarrollado como prueba técnica. Consiste en una librería de componentes Angular (`ui-lib`) y una aplicación demo (`demo-app`) que consume la API de Rick & Morty.

---

## 🚀 Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Compilar la librería
ng build ui-lib

# Correr la app
ng serve demo-app
```

Abrir en el navegador: `http://localhost:4200`

---

## 📦 Componentes de la librería

### `<ui-button>`

| Input | Tipo | Descripción |
|-------|------|-------------|
| label | string | Texto del botón |
| variant | 'primary' \| 'secondary' \| 'danger' | Estilo visual |
| size | 'sm' \| 'md' \| 'lg' | Tamaño |
| disabled | boolean | Bloquea la interacción |
| loading | boolean | Muestra spinner |

| Output | Tipo | Descripción |
|--------|------|-------------|
| clicked | void | Emite al hacer clic |

**Ejemplo:**
```html
<ui-button label="Hola" variant="primary" size="md" />
```

---

### `<ui-card>`

| Input | Tipo | Descripción |
|-------|------|-------------|
| title | string | Título del header |
| subtitle | string \| null | Subtítulo opcional |
| elevation | 'flat' \| 'raised' \| 'outlined' | Estilo visual |

| Output | Tipo | Descripción |
|--------|------|-------------|
| headerClicked | void | Emite al hacer clic en el header |

**Ejemplo:**
```html
<ui-card title="Rick Sanchez" elevation="raised">
  <p>Contenido aquí</p>
</ui-card>
```

---

### `<ui-select>`

| Input | Tipo | Descripción |
|-------|------|-------------|
| options | SelectOption[] | Lista de opciones |
| label | string | Etiqueta visible |
| placeholder | string | Texto sin selección |
| loading | boolean | Estado de carga |
| disabled | boolean | Bloquea la interacción |

| Model | Tipo | Descripción |
|-------|------|-------------|
| value | string \| null | Valor seleccionado |

| Output | Tipo | Descripción |
|--------|------|-------------|
| selectionChange | SelectOption | Emite la opción completa |

**Ejemplo:**
```html
<ui-select
  label="Recurso"
  [options]="opciones"
  (selectionChange)="onChange($event)"
/>
```

---

### `<ui-table>`

| Input | Tipo | Descripción |
|-------|------|-------------|
| columns | TableColumn[] | Definición de columnas |
| rows | T[] | Datos a renderizar |
| loading | boolean | Muestra skeleton |
| emptyMessage | string | Mensaje sin datos |
| errorMessage | string \| null | Mensaje de error |

| Output | Tipo | Descripción |
|--------|------|-------------|
| actionTriggered | TableAction | Emite { action, row } |

**Ejemplo:**
```html
<ui-table
  [columns]="columnas"
  [rows]="datos"
  [loading]="cargando"
  (actionTriggered)="onAction($event)"
/>
```

---

## 🎨 Decisiones de diseño

- **Tema oscuro** inspirado en el universo de Rick & Morty con paleta verde neón sobre fondos oscuros.
- **Signals API** de Angular 17+ para manejo de estado reactivo.
- **Standalone components** con `ChangeDetectionStrategy.OnPush` para mejor rendimiento.
- **Servicio centralizado** que maneja todas las peticiones HTTP y el estado de la app.
- **Tabla genérica** que no conoce el dominio de los datos, solo renderiza columnas.

---

## 🤖 Uso de IA