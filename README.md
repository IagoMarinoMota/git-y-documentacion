# Git y documentación

Proyecto mínimo en JavaScript para practicar flujo de trabajo con Git, revisión de cambios, protección de ramas, documentación automática y control de versiones sobre funciones de cálculo de precios e impuestos.

## Requisitos
- Linux con **Git** y **Node.js LTS** (`npm`)
- Cuenta en GitHub o GitLab con autenticación SSH configurada

## Instalación
```bash
git clone git@github.com:TU_USUARIO/git-y-documentacion.git
cd git-y-documentacion
npm install
Uso
const { calcularSubtotal, calcularCuotaIva, calcularTotalConIva, aplicarDescuento } = require("./src/precios");

const subtotal = calcularSubtotal(24.5, 2);
const importeConDescuento = aplicarDescuento(subtotal, 10);
const totalConIva = calcularTotalConIva(importeConDescuento, 0.21);

console.log({ subtotal, importeConDescuento, totalConIva });
### 3. Comprobar el estado y confirmar en `main`

```bash
git status
git add .gitignore README.md
git commit -m "docs: añadir .gitignore y README.md con descripción, requisitos, instalación y uso"
git push origin main
