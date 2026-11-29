# Changelog

Todos los cambios notables de este proyecto se documentarán en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es/1.0.0/),
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/lang/es/).

## [1.0.0] - 2026-11-29

### Añadido
- Funciones de cálculo de precios e impuestos en `src/precios.js` (`calcularSubtotal`, `calcularCuotaIva`, `calcularTotalConIva` y `aplicarDescuento`).
- Configuración del proyecto con `npm` y dependencia de desarrollo `jsdoc`.
- Documentación de código con JSDoc y sitio HTML generado en `docs/api`.
- Documentación completa en `README.md`, incluyendo instalación, uso, resolución de conflictos y medidas de seguridad.
- Protección de la rama `main` mediante ruleset en GitHub.

### Corregido
- Validación de base imponible negativa en `calcularCuotaIva` tras la revisión de la Pull Request.
- Resolución de conflicto en la tasa de IVA por defecto de `calcularTotalConIva` entre `main` y `feature/impuestos`.
