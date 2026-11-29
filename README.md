# calculadora-iva

Pequeña librería en JavaScript (Node.js) para calcular precios con IVA. La he hecho para la práctica 2 de MP0614 (Despliegue de Aplicaciones Web): sirve de excusa para recorrer el circuito de repositorio, ramas, revisión, protección de rama y documentación generada.

## Requisitos

- Node.js 20 o superior
- npm (viene con Node.js)
- Git

## Instalación

```bash
git clone https://github.com/devlibra-py/calculadora-iva.git
cd calculadora-iva
npm ci
```

`npm ci` instala exactamente las versiones que aparecen en `package-lock.json`.

## Uso

```js
const { precioFinal } = require('./src/precios');

precioFinal(100, 'general');      // 121
precioFinal(19.99, 'reducido');   // 21.99
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta las pruebas con el runner nativo de Node (`node --test`) |
| `npm run docs` | Genera la documentación de la API con JSDoc en `docs/api` |

## Licencia

MIT
