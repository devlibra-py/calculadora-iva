'use strict';

const TIPOS_IVA = Object.freeze({ general: 21, reducido: 10, superreducido: 4, exento: 0 });

function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

function calcularIva(base, tipo) {
  if (typeof base !== 'number' || Number.isNaN(base) || base < 0) {
    throw new RangeError('La base debe ser un número mayor o igual que 0');
  }
  if (!(tipo in TIPOS_IVA)) {
    throw new Error(`Tipo de IVA desconocido: ${tipo}`);
  }
  const porcentaje = TIPOS_IVA[tipo];
  return redondear(base * porcentaje / 100);
}

function precioFinal(base, tipo = 'general') {
  return redondear(base + calcularIva(base, tipo));
}

module.exports = { TIPOS_IVA, redondear, calcularIva, precioFinal };
