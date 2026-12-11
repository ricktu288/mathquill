// Interfaces 1 and 2 need jQuery available before MathQuill loads.
window.jQuery = require('jquery');
require('./build/mathquill.js');
require('./build/mathquill.css');

module.exports = window.MathQuill;
