'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calcularIva, precioFinal, redondear } = require('../src/precios');

test('redondea a céntimos', () => {
  assert.equal(redondear(10), 10);
  assert.equal(redondear(2.456), 2.46);
});

test('calcula el IVA general, reducido y superreducido', () => {
  assert.equal(calcularIva(100, 'general'), 21);
  assert.equal(calcularIva(100, 'reducido'), 10);
  assert.equal(calcularIva(100, 'superreducido'), 4);
});

test('precioFinal usa el tipo general por defecto', () => {
  assert.equal(precioFinal(100), 121);
  assert.equal(precioFinal(19.99, 'reducido'), 21.99);
});

test('rechaza tipos desconocidos y bases no válidas', () => {
  assert.throws(() => calcularIva(100, 'genral'), /Tipo de IVA desconocido/);
  assert.throws(() => calcularIva(-5, 'general'), RangeError);
  assert.throws(() => calcularIva('100', 'general'), RangeError);
});

test('el tipo exento no suma IVA', () => {
  assert.equal(precioFinal(50, 'exento'), 50);
});
