// ═══════════════════════════════════════════════
//  script.js — Calculadora Básica
//  ITZEL CANO RIVAS -  UVEG 2026
// ═══════════════════════════════════════════════

// VARIABLES DE ESTADO
let expresion      = "";    // Expresión acumulada en pantalla
let resultado      = null;  // Último resultado calculado
let esperaOperando = false; // true si el último botón fue un operador

// REFERENCIA AL ELEMENTO PANTALLA
const pantalla = document.getElementById("pantalla");

// FUNCIÓN: actualizarPantalla
function actualizarPantalla(texto) {
  pantalla.textContent = texto;
  pantalla.classList.add("activa");
  setTimeout(() => pantalla.classList.remove("activa"), 200);
}

// FUNCIÓN: agregarNumero — clic en 0-9 o "."
function agregarNumero(num) {
  if (resultado !== null && !esperaOperando) {
    expresion = "";
    resultado = null;
  }

  // Evitar doble punto decimal en el mismo número
  if (num === ".") {
    const tokens      = expresion.split(/[\+\-\*\/]/);
    const ultimoToken = tokens[tokens.length - 1];
    if (ultimoToken.includes(".")) return;
  }

  expresion += num;
  esperaOperando = false;
  actualizarPantalla(expresion);
}

// FUNCIÓN: agregarOperacion — clic en +, -, *, /
function agregarOperacion(op) {
  if (expresion === "" && resultado === null) return;

  if (resultado !== null && expresion === "") {
    expresion = String(resultado);
    resultado = null;
  }

  // Reemplazar operador colgante si ya hay uno al final
  const ultimoChar = expresion.slice(-1);
  if (["+", "-", "*", "/"].includes(ultimoChar)) {
    expresion = expresion.slice(0, -1);
  }

  expresion += op;
  esperaOperando = true;
  actualizarPantalla(expresion);
}

// FUNCIÓN: calcularResultado — clic en "="
function calcularResultado() {
  if (expresion === "") return;

  const expLimpia = expresion.replace(/[\+\-\*\/]$/, "");
  if (expLimpia === "") return;

  try {
    resultado = Function('"use strict"; return (' + expLimpia + ')')();

    if (!Number.isInteger(resultado)) {
      resultado = parseFloat(resultado.toFixed(10));
    }

    actualizarPantalla(resultado);
    expresion      = "";
    esperaOperando = false;

  } catch (e) {
    actualizarPantalla("Error");
    expresion = "";
    resultado = null;
  }
}

// FUNCIÓN: limpiar — clic en "C"
function limpiar() {
  expresion      = "";
  resultado      = null;
  esperaOperando = false;
  actualizarPantalla("0");
}

// SOPORTE DE TECLADO (bonus)
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9")             agregarNumero(e.key);
  else if (e.key === ".")                        agregarNumero(".");
  else if (e.key === "+")                        agregarOperacion("+");
  else if (e.key === "-")                        agregarOperacion("-");
  else if (e.key === "*")                        agregarOperacion("*");
  else if (e.key === "/") { e.preventDefault();  agregarOperacion("/"); }
  else if (e.key === "Enter" || e.key === "=")   calcularResultado();
  else if (e.key === "Escape" || e.key === "c")  limpiar();
  else if (e.key === "Backspace") {
    expresion = expresion.slice(0, -1);
    actualizarPantalla(expresion || "0");
  }
});