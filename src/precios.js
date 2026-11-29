/**
 * Calcula el subtotal de una línea a partir del precio unitario y la cantidad.
 *
 * @param {number} precioUnitario - Precio de una unidad (no negativo).
 * @param {number} cantidad - Número de unidades (no negativo).
 * @returns {number} Subtotal redondeado a dos decimales.
 */
function calcularSubtotal(precioUnitario, cantidad) {
  if (precioUnitario < 0 || cantidad < 0) {
    throw new Error("El precio unitario y la cantidad no pueden ser negativos");
  }
  return Number((precioUnitario * cantidad).toFixed(2));
}

/**
 * Calcula el importe correspondiente al IVA sobre una base imponible.
 *
 * @param {number} baseImponible - Importe base sobre el que se aplica el impuesto.
 * @param {number} [tasaIva=0.21] - Tasa de IVA en tanto por uno (por ejemplo, 0.21 para 21%).
 * @returns {number} Cuota de IVA redondeada a dos decimales.
 */
function calcularCuotaIva(baseImponible, tasaIva = 0.21) {
  if (baseImponible < 0 || tasaIva < 0) {
    throw new Error("La base imponible y la tasa de IVA no pueden ser negativas");
  }
  return Number((baseImponible * tasaIva).toFixed(2));
}

/**
 * Calcula el importe total sumando el IVA al subtotal indicado.
 *
 * @param {number} subtotal - Importe base antes de impuestos.
 * @param {number} [tasaIva=0.21] - Tasa de IVA en tanto por uno.
 * @returns {number} Importe total con IVA redondeado a dos decimales.
 */
function calcularTotalConIva(subtotal, tasaIva = 0.21) {
  if (subtotal < 0 || tasaIva < 0) {
    throw new Error("El subtotal y la tasa de IVA no pueden ser negativos");
  }
  return Number((subtotal + calcularCuotaIva(subtotal, tasaIva)).toFixed(2));
}
/**
 * Calcula el subtotal de una línea a partir del precio unitario y la cantidad.
 *
 * @param {number} precioUnitario - Precio de una unidad (no negativo).
 * @param {number} cantidad - Número de unidades (no negativo).
 * @returns {number} Subtotal redondeado a dos decimales.
 */
function calcularSubtotal(precioUnitario, cantidad) {
  if (precioUnitario < 0 || cantidad < 0) {
    throw new Error("El precio unitario y la cantidad no pueden ser negativos");
  }
  return Number((precioUnitario * cantidad).toFixed(2));
}

/**
 * Calcula el importe correspondiente al IVA sobre una base imponible.
 *
 * @param {number} baseImponible - Importe base sobre el que se aplica el impuesto.
 * @param {number} [tasaIva=0.21] - Tasa de IVA en tanto por uno (por ejemplo, 0.21 para 21%).
 * @returns {number} Cuota de IVA redondeada a dos decimales.
 */
function calcularCuotaIva(baseImponible, tasaIva = 0.21) {
  if (baseImponible < 0 || tasaIva < 0) {
    throw new Error("La base imponible y la tasa de IVA no pueden ser negativas");
  }
  return Number((baseImponible * tasaIva).toFixed(2));
}

/**
 * Calcula el importe total sumando el IVA al subtotal indicado.
 *
 * @param {number} subtotal - Importe base antes de impuestos.
 * @param {number} [tasaIva=0.21] - Tasa de IVA en tanto por uno.
 * @returns {number} Importe total con IVA redondeado a dos decimales.
 */
function calcularTotalConIva(subtotal, tasaIva = 0.21) {
  if (subtotal < 0 || tasaIva < 0) {
    throw new Error("El subtotal y la tasa de IVA no pueden ser negativos");
  }
  return Number((subtotal + calcularCuotaIva(subtotal, tasaIva)).toFixed(2));
}

/**
 * Aplica un descuento porcentual sobre un importe dado.
 *
 * @param {number} importe - Importe inicial no negativo.
 * @param {number} porcentajeDescuento - Porcentaje de descuento entre 0 y 100.
 * @returns {number} Importe final tras el descuento, redondeado a dos decimales.
 */
function aplicarDescuento(importe, porcentajeDescuento) {
  if (importe < 0) {
    throw new Error("El importe no puede ser negativo");
  }
  if (porcentajeDescuento < 0 || porcentajeDescuento > 100) {
    throw new Error("El porcentaje de descuento debe estar entre 0 y 100");
  }
  const factor = 1 - porcentajeDescuento / 100;
  return Number((importe * factor).toFixed(2));
}

module.exports = {
  calcularSubtotal,
  calcularCuotaIva,
  calcularTotalConIva,
  aplicarDescuento
};
