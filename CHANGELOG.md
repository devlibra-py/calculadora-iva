# Changelog

Todos los cambios relevantes de este proyecto se documentan en este fichero.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [Unreleased]

## [1.0.0] - 2026-11-29

### Added

- `TIPOS_IVA` con los tipos general (21 %), reducido (10 %) y superreducido (4 %).
- Tipo `exento` (0 %) para productos sin IVA (#2).
- `calcularIva(base, tipo)`: cuota de IVA redondeada a céntimos (#1).
- `precioFinal(base, tipo)`: precio con IVA; usa el tipo general por defecto (#1).
- Pruebas con el runner nativo de Node (`npm test`).
- Documentación de la API con JSDoc, generada en `docs/api` con `npm run docs` (#4).

### Changed

- `TIPOS_IVA` se congela con `Object.freeze` para que no se pueda modificar en tiempo de ejecución (#3).

### Fixed

- `calcularIva` lanza un error si el tipo de IVA no existe o la base no es válida, en lugar de devolver `NaN` (#1).

### Security

- `.env` excluido del repositorio mediante `.gitignore`; se versiona solo `.env.example`.

[Unreleased]: https://github.com/devlibra-py/calculadora-iva/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/devlibra-py/calculadora-iva/releases/tag/v1.0.0
