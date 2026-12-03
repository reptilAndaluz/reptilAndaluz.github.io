# Guía para alumnos - Fundamentos de JavaScript (TDD)

## Objetivo
Aprender JavaScript implementando las funciones de cada ejercicio siguiendo
TDD (Test-Driven Development): los tests ya existen y fallan (rojo);
tu trabajo es hacerlos pasar (verde) sin modificar los tests.

## Flujo TDD
1. Ejecuta `npm test` y observa los fallos (rojo).
2. Abre el ejercicio correspondiente en `js/ejercicio-NN.js`.
3. Localiza la función con `throw new Error('TODO: implementar (TDD)')`.
4. Implementa la función manteniendo la firma y los comentarios.
5. Vuelve a ejecutar `npm test` hasta que el test pase (verde).
6. Ejecuta `npm run lint` para asegurar 0 errores.
7. Repite con el siguiente ejercicio.

## Comandos
- `npm test` — ejecuta todos los tests (Jest).
- `npm run test:watch` — modo watch para desarrollo.
- `npm run lint` — ESLint (debe dar 0 errores).
- `npm run format` — Prettier (formatea el código).

## Convenciones
- No modifiques los archivos de test (`tests/...`).
- No cambies las firmas de las funciones ni `module.exports`.
- Mantén el código compatible con navegador y Node (CommonJS).
- El bloque guardado por `if (typeof document !== "undefined")` no debe romperse.
- Usa español en comentarios y mensajes.

## Checklist por ejercicio
- [ ] Función implementada.
- [ ] Tests del ejercicio en verde.
- [ ] `npm run lint` sin errores.
- [ ] Navegador sigue funcionando (abrir `.html`).

## Consejos
- Lee el enunciado en `EJERCICIOS.md` y los comentarios del archivo.
- Implementa primero la función "pura" (la que se testea).
- Usa `console.log` para depurar, pero no dejes código muerto.
- Si un test falla, lee el mensaje de Jest con atención.
- No "arregles" los tests: corrige la implementación.
