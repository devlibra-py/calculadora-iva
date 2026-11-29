'use strict';

const TIPOS_IVA = { general: 21, reducido: 10, superreducido: 4 };

function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

function calcularIva(base, tipo) {
  const porcentaje = TIPOS_IVA[tipo];
  return redondear(base * porcentaje / 100);
}

function precioFinal(base, tipo = 'general') {
  return redondear(base + calcularIva(base, tipo));
}

module.exports = { TIPOS_IVA, redondear, calcularIva, precioFinal };
