# Star Wars Characters – React + Bootstrap

Aplicación de ejemplo creada con Create React App que consume la API pública de Star Wars (SWAPI) para listar personajes con búsqueda en tiempo real, orden alfabético y una interfaz moderna con Bootstrap.

## 🚀 Características

- **Búsqueda en tiempo real** mientras escribes.
- **Orden alfabético** de resultados y del listado completo.
- **Carga de todos los personajes** (no solo 10, paginación manejada automáticamente).
- **UI moderna** con Bootstrap 5 y Bootstrap Icons.
- **Diseño responsive** con tarjetas y grid.

## 📦 Requisitos

- Node.js 16+ (recomendado 18 LTS o superior)
- npm 8+

Si ya tienes el proyecto local (por ejemplo, entregado por la institución), entra a la carpeta `ajax-react-lab` y ejecuta `npm install`.

## ▶️ Ejecución en Desarrollo

```bash
npm start
```

Abre http://localhost:3000 en tu navegador. El servidor de desarrollo se recarga al guardar cambios.

## 🧪 Scripts útiles

- `npm start`: inicia el modo desarrollo.
- `npm test`: corre pruebas en modo watch.
- `npm run build`: genera build de producción en la carpeta `build`.

## 🛠️ Tecnologías y Librerías

- React 19 (CRA)
- axios
- Bootstrap 5 y react-bootstrap
- Bootstrap Icons (vía CDN en `App.css`)

## 📁 Estructura relevante

- `src/CharacterLoader.js`: componente principal con carga, búsqueda y orden.
- `src/CharacterLoader.css`: estilos personalizados de la vista.
- `src/index.js`: importa estilos de Bootstrap.
- `src/App.css`: estilos globales y carga de Bootstrap Icons.

---

> A continuación se mantiene el contenido original de Create React App por referencia.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
