'use strict';

/**
 * Cálculo de precios con IVA.
 * @module precios
 */

/**
 * Porcentajes de IVA vigentes en España. Está congelado con `Object.freeze`
 * para que ningún otro módulo pueda cambiarlos en tiempo de ejecución.
 * @type {Readonly<{general: number, reducido: number, superreducido: number, exento: number}>}
 */
const TIPOS_IVA = Object.freeze({ general: 21, reducido: 10, superreducido: 4, exento: 0 });

/**
 * Redondea una cantidad a céntimos (dos decimales).
 * @param {number} valor - Cantidad en euros.
 * @returns {number} La cantidad redondeada a dos decimales.
 * @example
 * redondear(2.456); // 2.46
 */
function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

/**
 * Calcula la cuota de IVA de una base imponible.
 * @param {number} base - Precio sin IVA. Debe ser un número mayor o igual que 0.
 * @param {('general'|'reducido'|'superreducido'|'exento')} tipo - Tipo de IVA que se aplica.
 * @returns {number} Cuota de IVA redondeada a céntimos.
 * @throws {RangeError} Si la base no es un número o es negativa.
 * @throws {Error} Si el tipo de IVA no existe en {@link TIPOS_IVA}.
 * @example
 * calcularIva(100, 'reducido'); // 10
 */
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

/**
 * Calcula el precio final (base + IVA).
 * @param {number} base - Precio sin IVA.
 * @param {('general'|'reducido'|'superreducido'|'exento')} [tipo='general'] - Tipo de IVA. Si no se indica, se usa el general.
 * @returns {number} Precio con IVA incluido, redondeado a céntimos.
 * @throws {RangeError} Si la base no es válida.
 * @throws {Error} Si el tipo de IVA no existe.
 * @example
 * precioFinal(100);              // 121
 * precioFinal(19.99, 'reducido'); // 21.99
 */
function precioFinal(base, tipo = 'general') {
  return redondear(base + calcularIva(base, tipo));
}

module.exports = { TIPOS_IVA, redondear, calcularIva, precioFinal };
