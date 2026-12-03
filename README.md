# Portfolio DWECL · Adrián Burgos Tomé (`reptilAndaluz`)

Portfolio personal y colección interactiva de prácticas del módulo **Desarrollo Web en Entorno Cliente (DWECL)**, preparado para su publicación directa en GitHub Pages y con suite automatizada de pruebas unitarias y linter.

## Estructura del proyecto

```text
.
├── index.html                  # Portfolio principal
├── visor.html                  # Visor de código fuente + ejecución interactiva en iframe
├── favicon.svg
├── assets/
│   ├── css/portfolio.css       # Sistema de diseño global (modo claro/oscuro)
│   └── img/adrian.jpg
└── dwecl/
    ├── index.html              # Portal curricular y catálogo de ejercicios, katas y clase
    ├── guia-profesor.html      # Guía HTML para implementación y adaptación de tests Jest
    ├── package.json            # Scripts npm (test, lint, format) y dependencias Jest/ESLint
    ├── .eslintrc.json          # Configuración ESLint (Browser + Node + Jest)
    ├── .prettierrc.json        # Reglas de formateo Prettier
    ├── shared/
    │   ├── ejercicio.css       # Hoja de estilos base compartida por los 21 ejercicios
    │   └── utils.js            # Utilidades compartidas (crearMostrar, leerNumeros, sonValidos)
    ├── ejercicios/
    │   ├── ejercicio-01/       # index.html, style.css (--hue), script.js, ejercicio-01.test.js
    │   └── ... /ejercicio-21/
    ├── ejerciciosClase/        # Prácticas de clase (decorador.js + runner interactivo)
    └── kata_asincroniaJS/      # Katas de JavaScript (codekata1..7,9.js + runner)
```

## Desarrollo, Tests y Calidad de Código

Todos los ejercicios funcionan de forma independiente tanto en el navegador como en Node.js (`node script.js`) y cuentan con tests unitarios co-ubicados en Jest.

```bash
cd dwecl
npm install          # Instalar dependencias de desarrollo (Jest, ESLint, Prettier)
npm test             # Ejecutar las 21 suites de test (45 tests)
npm run lint         # Verificar reglas ESLint en todo dwecl/
npm run format       # Formatear código según .prettierrc.json
```

## Previsualización local

Puedes servir la raíz del repositorio con cualquier servidor estático:

```bash
python3 -m http.server 8080
```

Y abrir `http://localhost:8080/index.html` o `http://localhost:8080/dwecl/index.html`.
