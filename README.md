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

## Seguridad

- **Autenticación:** acceso a GitHub mediante clave SSH (`ed25519`) y verificación en dos pasos (**2FA**) activa en la cuenta.
- **Permisos:** rama `main` protegida en GitHub para prohibir confirmaciones directas sin Pull Request, impedir su borrado y bloquear la reescritura del historial (`force push`).
- **Secretos:** ficheros sensibles como `.env`, claves o tokens quedan fuera del control de versiones con `.gitignore`, y los valores sensibles se usan solo mediante variables de entorno o secretos de GitHub.
- **Copias:** historial y código sincronizados con el remoto de GitHub (`origin`), copia local actualizada en el equipo y respaldos periódicos.

### 3. Comprobar el estado y confirmar en `main`

```bash
git status
git add .gitignore README.md
git commit -m "docs: añadir .gitignore y README.md con descripción, requisitos, instalación y uso"
git push origin main
