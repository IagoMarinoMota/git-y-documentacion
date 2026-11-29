function calcularSubtotal(precioUnitario, cantidad) {
  if (precioUnitario < 0 || cantidad < 0) {
    throw new Error("El precio unitario y la cantidad no pueden ser negativos");
  }
  return Number((precioUnitario * cantidad).toFixed(2));
}

function calcularCuotaIva(baseImponible, tasaIva = 0.21) {
  if (baseImponible < 0 || tasaIva < 0) {
    throw new Error("La tasa de IVA no puede ser negativa");
  }
  return Number((baseImponible * tasaIva).toFixed(2));
}

function calcularTotalConIva(subtotal, tasaIva = 0.04) {
  if (subtotal < 0 || tasaIva < 0) {
    throw new Error("El subtotal y la tasa de IVA no pueden ser negativos");
  }
  return Number((subtotal + calcularCuotaIva(subtotal, tasaIva)).toFixed(2));
}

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
