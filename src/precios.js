'use strict';

function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

module.exports = { redondear };
