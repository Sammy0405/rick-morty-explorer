# 📋 Bitácora de Desarrollo

## Día 1 — Configuración del entorno

### Decisiones tomadas
- Se eligió usar un Angular workspace con dos proyectos separados (`ui-lib` y `demo-app`) para mantener una separación clara entre la librería y la aplicación consumidora.
- Se instaló Tailwind CSS v3 específicamente (no v4) siguiendo los requisitos del examen.
- Se configuró `rootDir: src` en `tsconfig.lib.json` para resolver errores de compilación de TypeScript.

### Retos encontrados
- **Error de PowerShell**: Windows bloqueaba la ejecución de scripts. Se resolvió ejecutando `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.
- **Archivos con nombres incorrectos**: Angular generó archivos con nombres diferentes a los esperados (`button.ts` en lugar de `button.component.ts`). Se adaptaron los `templateUrl` para que coincidieran.
- **Cache de Angular**: Al reiniciar el PC los archivos de caché bloqueaban la carpeta. Se resolvió cerrando VS Code antes de eliminar la carpeta.

---

## Día 1 — Librería de componentes (ui-lib)

### Componente Button
- Se implementó con `input()`, `output()` y `ChangeDetectionStrategy.OnPush` siguiendo las convenciones de Angular 17+.
- El método `getClasses()` calcula dinámicamente las clases de Tailwind según `variant` y `size`.
- El evento `clicked` solo emite si el botón no está `disabled` ni en `loading`.

### Componente Card
- Se usó `ng-content` para proyectar contenido arbitrario en el body de la card.
- El header emite `headerClicked` al hacer clic, desacoplando la lógica del componente padre.

### Componente Select
- Se usó `model()` de Angular 17+ para implementar two-way binding del valor seleccionado.
- Se agregó estado de skeleton loading con `animate-pulse` de Tailwind.

### Componente Table
- Se implementó como componente genérico con `T extends Record<string, unknown>`.
- Maneja cuatro estados: loading (skeleton rows), empty, error y datos normales.
- Emite `actionTriggered` con `{ action: 'view' | 'delete', row }` sin conocer el dominio.

---

## Día 1 — Demo App

### Servicio RickMortyService
- Se centralizó todo el estado en signals: `activeResource`, `activeStatus`, `rows`, `loading`, `error`.
- Los componentes no hacen llamadas HTTP directas, todo pasa por el servicio.
- Se usó `async/await` con `fetch` nativo para las peticiones a la API.

### Flujo principal
- Al iniciar la app se cargan los personajes por defecto.
- Al cambiar el recurso se resetea el filtro de status automáticamente.
- El modal muestra todos los campos del registro usando `getEntries()` que maneja objetos anidados.

### Retos encontrados
- **[object Object]**: Los campos `origin` y `location` de la API son objetos anidados. Se resolvió extrayendo el campo `name` dentro de `getEntries()`.
- **Tipado estricto**: La tabla genérica requería `Record<string, unknown>[]` en lugar de `unknown[]`. Se resolvió casteando el resultado de la API.

---

## Herramientas de IA utilizadas

### Claude (Anthropic)
- **Rol**: Instructor y guía paso a paso durante todo el desarrollo.
- **Qué se aceptó**: La estructura de los componentes, las interfaces TypeScript, la lógica del servicio con signals.
- **Qué se modificó**: Los `templateUrl` se ajustaron según los nombres reales de archivos generados por Angular CLI. El método `getEntries()` se modificó para manejar objetos anidados de la API.
- **Qué se aprendió**: Qué es cada línea de código, por qué se usa cada convención, cómo funciona el flujo de datos entre componentes y servicios.