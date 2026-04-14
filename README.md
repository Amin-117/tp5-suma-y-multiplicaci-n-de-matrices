# Proyecto Calculadora de Matrices

Proyecto simple de calculadora de matrices con una interfaz web en el frontend y dos backends alternativos:
- `backend-node/`: API con Node.js y Express
- `backend-python/`: API con Python y Flask
- `frontend/`: Interfaz web que consume ambos servicios

## Descripción

La aplicación permite ingresar dos matrices, seleccionar una operación (`suma` o `multiplicación`) y calcular el resultado usando uno de los dos backends. El frontend genera las tablas de entrada y muestra el resultado en pantalla.

## Estructura

- `backend-node/`
  - `package.json` - Dependencias y configuración de Node.js
  - `server.js` - Código del servidor Express (aunque en `package.json` el `main` está configurado como `app.js`)
- `backend-python/`
  - `app.py` - Servidor Flask que expone `/calculate`
- `frontend/`
  - `index.html` - Página principal
  - `script.js` - Lógica para generar matrices, enviar solicitudes y mostrar resultados
  - `style.css` - Estilos CSS (actualmente vacío)

## Tecnologías usadas

- Frontend: HTML, CSS y JavaScript
- Backend Node.js: Express, CORS
- Backend Python: Flask, Flask-CORS

## Requisitos

- Node.js y npm para el backend Node
- Python 3 y pip para el backend Python
- Navegador web para abrir el frontend

## Instalación y ejecución

### Backend Python

1. Abrir terminal en `backend-python`
2. Instalar dependencias:

```bash
pip install flask flask-cors
```

3. Ejecutar el servidor:

```bash
python app.py
```

El servidor quedará escuchando en `http://localhost:5000`.

### Backend Node.js

1. Abrir terminal en `backend-node`
2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar el servidor Node (puede ser necesario crear o renombrar el archivo a `app.js` si así lo requiere `package.json`):

```bash
node server.js
```

El servidor quedará escuchando en `http://localhost:3000`.

### Frontend

1. Abrir `frontend/index.html` en el navegador.
2. Ingresar las dimensiones de las matrices A y B.
3. Generar las tablas.
4. Completar los valores de las matrices.
5. Seleccionar la operación y elegir el backend deseado:
   - `Calcular (Node.js)` → usa `http://localhost:3000/calculate`
   - `Calcular (Python)` → usa `http://localhost:5000/calculate`

## Uso

- Suma: ambas matrices deben tener las mismas dimensiones.
- Multiplicación: las columnas de la matriz A deben coincidir con las filas de la matriz B.
- Si las dimensiones son incompatibles, el backend devolverá un error.

## Observaciones

- `style.css` está presente pero no contiene estilos definidos.
- `backend-node/package.json` indica `main: app.js`, pero el archivo presente es `server.js`.
- El frontend consume los endpoints mediante `fetch` y renderiza la matriz resultante en una tabla.

## Mejoras sugeridas

- Agregar validación de entradas más robusta en el frontend.
- Añadir estilos al `frontend/style.css`.
- Sincronizar el nombre del archivo principal en `backend-node/package.json` con el servidor real.
- Agregar manejo de errores más detallado en el frontend y el backend.
