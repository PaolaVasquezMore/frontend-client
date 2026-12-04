# Frontend Client – Indicadores Económicos de Chile

Taller de Desarrollo Frontend & Backend for Frontend (BFF)

## Integrante

- Paola Vasquez Moreno, Rol USM: 202073119-5, Correo: paola.vasquez@usm.cl

## Descripción

SPA en React 19 + Vite con Material UI y grilla de Bootstrap. Consume exclusivamente el BFF
(NestJS), nunca la API externa. Patrones: Container/Presentational y Provider (Context API).

## Requisitos

- Node.js 20 o superior
- El BFF corriendo en `http://localhost:3000`

## Ejecución

1. Levantar el BFF: https://github.com/PaolaVasquezMore/bff-service
   ```bash
   cd bff-service
   npm install
   npm run start:dev
   ```
2. Levantar el frontend:
   ```bash
   cd frontend-client
   npm install
   npm run dev
   ```
3. Abrir `http://localhost:5173`

## Rutas

- `/` Inicio: descripción del proyecto e integrante.
- `/implementacion`: tarjetas, tabla, diálogo de detalle, recarga y manejo de errores.

## Estructura

```
src/
├── components/   # Presentational: NavigationBar, DataTable, DataCard, DetailDialog
├── containers/   # Container: HomeContainer, ImplementationContainer
├── context/      # DataContext (Provider + hook useData)
├── services/     # bffClient.js (único acceso al BFF)
├── App.jsx       # Rutas
└── main.jsx
```
