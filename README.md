# Sistema de Gestión para Gimnasio

Sistema web de gestión para gimnasio: clientes, usuarios, roles, autenticación,
membresías, pagos, reconocimiento facial y control de acceso.
Proyecto académico desarrollado con **React** (frontend), **Node.js con Express**
(backend) y **MySQL local** (base de datos).

> **Estado**: Sprint 3 — entrenadores, asignaciones, rutinas, objetivos y
> progresos, vista propia del cliente, dashboard administrativo y carga del
> personal (ver `docs/sprint-3.md`).

## Estructura del proyecto

```text
├── frontend/          # Aplicación React (JavaScript, Vite)
│   ├── public/        # Pesos del modelo facial (modelos-faciales/)
│   └── src/           # pages/, components/, services/, context/
├── backend/           # API REST con Express y ES Modules
│   └── src/           # config/, routes/, controllers/, services/, models/,
│                      # middlewares/, validators/, utils/
├── database/          # Scripts SQL versionados de MySQL
│   ├── migrations/    # Estructura de tablas (InnoDB, utf8mb4)
│   ├── seeds/         # Usuario administrador y datos de prueba
│   └── scripts/       # Utilidades en ES Modules
├── docs/              # Contexto del proyecto, reglas y alcance de sprints
└── specs/             # Especificaciones y planes de cada funcionalidad
```

## Requisitos

- Node.js 20 o superior.
- MySQL 8.x en ejecución local, con un **usuario dedicado** para la aplicación
  (no `root`); ver `database/README.md`.

## Puesta en marcha

1. **Variables de entorno** (credenciales de desarrollo):

   ```bash
   cp backend/.env.example backend/.env
   # Editar backend/.env con los datos de tu MySQL local
   ```

2. **Base de datos**:

   ```bash
   node database/scripts/crear-base-de-datos.js
   node database/scripts/ejecutar-migraciones.js
   ```

   Las migraciones `001_crear_tablas.sql`, `002_crear_tablas_sprint2.sql` y
   `003_crear_tablas_sprint3.sql` dejan la estructura completa del sistema
   (tablas base, tablas `tipos_membresia`, `membresias`, `pagos`, `rostros`,
   `accesos` y `auditoria`, y las tablas del Sprint 3: `entrenadores`,
   `asignaciones_entrenador`, `rutinas`, `ejercicios_rutina`,
   `objetivos_entrenamiento` y `progresos_clientes`).

3. **Semillas** (ambas idempotentes: se detienen si el registro ya existe):

   ```bash
   mysql -u root -p gym_sistema < database/seeds/seed-administrador.sql
   mysql -u root -p gym_sistema < database/seeds/seed-datos-sprint2.sql
   mysql -u root -p gym_sistema < database/seeds/seed-datos-sprint3.sql
   ```

   El usuario administrador semilla queda creado con estas credenciales de
   desarrollo (almacenadas con hash bcrypt):

   - Correo: `admin@gimnasio.test`
   - Contraseña: `Admin1234!`

   La segunda semilla crea los tipos de membresía "Mensual" (30 días, 500.00) y
   "Trimestral" (90 días, 1350.00) que usan los escenarios de membresías y pagos.
   La tercera crea un entrenador de prueba (correo
   `entrenador@gimnasio.test`, contraseña `Entrena1234!`) y dos clientes de
   ejemplo para los escenarios del Sprint 3.

4. **Backend** (puerto 3000):

   ```bash
   cd backend
   npm install
   npm run dev
   ```

5. **Frontend** (puerto 5173, con proxy hacia el backend):

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   Para los módulos faciales hay que copiar los pesos del modelo una sola vez
   (el paquete no expone un comando de copia, se hace a mano):

   ```bash
   cd frontend
   # PowerShell
   New-Item -ItemType Directory -Force public/modelos-faciales
   Copy-Item node_modules/@vladmandic/face-api/model/* public/modelos-faciales/
   ```

   Abrir `http://localhost:5173`.

## Pruebas

```bash
cd backend
npm test
```

Si MySQL no está disponible, las pruebas de integración se omiten con un
aviso (las pruebas que no requieren motor se ejecutan igualmente).

La guía de validación completa de extremo a extremo está en
`specs/001-base-usuarios-clientes/quickstart.md`,
`specs/002-membresias-pagos-acceso-facial/quickstart.md`,
`specs/003-entrenadores-rutinas-dashboard/quickstart.md` y
`specs/004-reportes-basicos/quickstart.md`.

### Scripts de validación de extremo a extremo

En la raíz del repositorio hay scripts de apoyo para la validación de los
reportes y de los flujos de los sprints anteriores. Requieren el backend en
marcha (`cd backend && npm start`) y la base de datos de desarrollo con la
semilla del Sprint 4 cargada.

| Script | Qué hace |
|--------|----------|
| `node scripts/validar-sprint-1-extremo-a-extremo.js` | Ejecuta los escenarios V1 a V9 del Sprint 1 contra el backend en marcha (40 comprobaciones) |
| `node scripts/validar-sprint-3-extremo-a-extremo.js` | Ejecuta los escenarios 3.1 a 3.8 del Sprint 3 contra el backend en marcha (48 comprobaciones) |
| `node scripts/cargar-semilla-sprint4.js` | Carga las semillas de datos del Sprint 2, 3 y 4 en la base de desarrollo y comprueba cuántos datos quedan |
| `node scripts/comprobar-base-desarrollo.js` | Muestra los tipos de membresía, los usuarios de apoyo y los clientes de la semilla |
| `node scripts/validar-reportes-extremo-a-extremo.js` | Ejecuta los escenarios de `specs/004-reportes-basicos/quickstart.md` §4 contra el backend en marcha |
| `node scripts/comprobar-pdf-exportado.js` | Descomprime los flujos del PDF exportado y comprueba el título, las cabeceras, los totales, los acentos y la ausencia de datos sensibles |
| `node scripts/generar-reporte-pruebas.js` | Ejecuta la suite archivo por archivo y regenera `resultados-pruebas.txt` y `resultados-pruebas.csv` |

## Roles del sistema

| Rol | Funciones en el Sprint 3 |
|-----|--------------------------|
| administrador | Todo lo de los Sprints 1 y 2; además: registrar, modificar y dar de baja entrenadores; asignar y reasignar entrenadores a clientes; consultar todas las rutinas, objetivos y progresos; dashboard administrativo con indicadores y auditoría |
| recepcionista | Asignar y reasignar entrenadores a clientes; consultar la carga del personal y el seguimiento (rutinas, objetivos y progresos) en modo lectura; **sin** editar rutinas ni registrar progresos |
| entrenador | Gestionar la rutina, los objetivos y los progresos de **su** carga de clientes; consultar su propia carga (`/api/personal/mi-carga`) |
| cliente | Únicamente "Mi cuenta", incluida la sección "Mi entrenamiento": su entrenador responsable, su rutina activa, sus objetivos y su histórico de progresos |

Los permisos se validan **siempre** en el backend; ocultar opciones en la
interfaz no es una medida de seguridad.

## Módulos del Sprint 2

| Módulo | Rutas | Notas |
|--------|-------|-------|
| Tipos de membresía | `/tipos-membresia` | Alta y modificación solo administrador |
| Membresías | `/membresias` | Una membresía activa por cliente; estados activo, vencido, suspendido y cancelado |
| Pagos y adeudos | `/pagos` | Efectivo y transferencia, pagos parciales, sin anulación |
| Registro facial | ficha del cliente | Descriptor de 128 componentes; nunca se guardan imágenes |
| Punto de acceso | `/punto-acceso` | Identifica, valida la membresía y registra el resultado |
| Consulta de accesos | `/accesos` | Vista completa o básica según el rol |
| Mi cuenta | `/mi-cuenta` | Reservado al cliente autenticado |
| Auditoría | backend | `GET /api/auditoria`, solo administrador |

## Módulos del Sprint 3

| Módulo | Rutas | Notas |
|--------|-------|-------|
| Entrenadores | `/api/entrenadores` | Ficha única por cuenta con rol `entrenador` (RN-15); alta y modificación solo administrador; la baja cierra sus asignaciones activas |
| Asignaciones | `/api/asignaciones` | Una sola asignación activa por cliente (RN-16); la reasignación cierra la anterior con fecha; el histórico nunca se elimina |
| Rutinas | `/api/rutinas` | El entrenador de la carga crea y modifica; una única rutina activa por cliente; el recepcionista solo consulta |
| Objetivos y progresos | `/api/objetivos`, `/api/progresos` | Objetivos con estados y fecha de cierre; progresos **inmutables** (sin PUT ni DELETE), ordenados por fecha |
| Mi entrenamiento | `/api/mi-entrenamiento` | Exclusivo del cliente; el cliente se resuelve desde el token (RN-22) |
| Dashboard | `/api/dashboard` | Exclusivo del administrador; doce indicadores con filtro de periodo |
| Personal | `/api/personal`, `/api/personal/mi-carga` | Carga del equipo con detalle y pendientes de asignación; `mi-carga` solo para el entrenador autenticado |

### Configuración del reconocimiento facial

| Variable | Descripción | Por defecto |
|----------|-------------|-------------|
| `FACIAL_UMBRAL` | Distancia euclidiana máxima para considerar que dos descriptores son la misma persona. A menor valor, más estricto. | `0.5` |

Los pesos del modelo viven en `frontend/public/modelos-faciales/` y **no** se
versionan dentro de `node_modules`; se copian al preparar el entorno.

## Seguridad

- Contraseñas almacenadas con hash bcrypt (nunca en texto plano).
- Autenticación mediante JWT con expiración de 8 horas.
- Secretos en variables de entorno; `.env` está en `.gitignore` y existe
  `.env.example` sin valores reales.
- Consultas parametrizadas contra MySQL (sin inyección SQL).
- Sin eliminación física de usuarios, clientes, membresías, pagos ni accesos:
  la baja es lógica por estado.
- **Datos biométricos**: solo se almacena el descriptor facial (128 números).
  No se guardan imágenes ni fotogramas, y ni las respuestas ni la auditoría
  exponen descriptores ni distancias.
- La identificación facial solo se puede invocar desde un endpoint
  autenticado; no existe una ruta pública de identificación.
- Los resultados del control de acceso son de solo escritura para el backend
  (no existen operaciones de modificación ni borrado).
- **Historiales inmutables (Sprint 3)**: los progresos de entrenamiento no
  tienen endpoints de modificación ni eliminación, y las asignaciones y
  rutinas pasadas se conservan cerradas o finalizadas (baja lógica siempre).
- El cliente solo consulta su propio entrenamiento: el identificador del
  cliente se resuelve en el backend desde el token, nunca desde un id enviado
  por el navegador (RN-22).

## Documentación relacionada

- `docs/project-context.md` — contexto maestro del proyecto.
- `docs/reglas.md` — reglas y principios del desarrollo (constitución).
- `docs/sprint-1.md` — alcance detallado del Sprint 1.
- `docs/sprint-2.md` — alcance detallado del Sprint 2.
- `docs/sprint-3.md` — alcance detallado del Sprint 3.
- `database/README.md` — instrucciones de la base de datos.
