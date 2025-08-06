
// === BÁSICO ===

// 1. Cálculo del precio con IVA
const precio = 300;
const iva = 21;
const total = precio + (precio * iva / 100);
console.log(`(1) Precio total con IVA: $${total}`);

// 2. Área y perímetro de un cuadrado
const lado = 5; // Puedes cambiar este valor
const area = lado * lado;
const perimetro = 4 * lado;
console.log(`(2) Área: ${area}`);
console.log(`(2) Perímetro: ${perimetro}`);

// 3. Saludo con nombre de usuario
const nombre = prompt("Escribe tu nombre");
alert("Hola " + nombre);

// 4. Promedio de tres números
const num1 = parseInt(prompt("Ingrese el primer número:"));
const num2 = parseInt(prompt("Ingrese el segundo número:"));
const num3 = parseInt(prompt("Ingrese el tercer número:"));
const promedio = (num1 + num2 + num3) / 3;
alert("El promedio es: " + promedio);

// 5. Consumo de combustible por kilómetro
const litros = parseFloat(prompt("Ingrese los litros de nafta consumidos:"));
const kilometros = parseFloat(prompt("Ingrese los kilómetros recorridos:"));
const consumo = litros / kilometros;
alert("El consumo de combustible por kilómetro es: " + consumo.toFixed(2));


// === OBJETOS ===

// 6. Clase Ficha
class Ficha {
  constructor(nombre) {
    this.nombre = nombre;
    this.sesiones = [];
    this.numsesiones = 0;
  }

  anotar(kilometros) {
    this.sesiones.push(kilometros);
    this.numsesiones++;
  }

  media() {
    const total = this.sesiones.reduce((acc, km) => acc + km, 0);
    return this.numsesiones > 0 ? total / this.numsesiones : 0;
  }
}

const ficha = new Ficha("Carlos");
ficha.anotar(5);
ficha.anotar(7);
ficha.anotar(8);
console.log(`(6) Media de kilómetros: ${ficha.media()}`);

// 7. Clase Factura
const clientes = [
  { nombre: "Ana", email: "ana@mail.com", telefono: "1111-1111" },
  { nombre: "Luis", email: "luis@mail.com", telefono: "2222-2222" },
  { nombre: "Clara", email: "clara@mail.com", telefono: "3333-3333" }
];

class Factura {
  constructor(idCliente, total) {
    this.idCliente = idCliente;
    this.total = total;
    this.estado = "pendiente";
  }

  cobrar() {
    this.estado = "pagada";
  }

  imprimir() {
    const cliente = clientes[this.idCliente];
    console.log(`(7) Factura para: ${cliente.nombre}`);
    console.log(`Email: ${cliente.email}`);
    console.log(`Teléfono: ${cliente.telefono}`);
    console.log(`Total: $${this.total}`);
    console.log(`Estado: ${this.estado}`);
  }
}

const factura1 = new Factura(0, 1500);
factura1.imprimir();
factura1.cobrar();
factura1.imprimir();

// 8. Clases Proveedor y Articulo
class Proveedor {
  constructor(nombre, email, telefono) {
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
  }
}

class Articulo {
  constructor(nombre, precio, proveedor) {
    this.nombre = nombre;
    this.precio = precio;
    this.proveedor = proveedor;
  }

  telefono() {
    return {
      nombre: this.proveedor.nombre,
      telefono: this.proveedor.telefono
    };
  }
}

const proveedor1 = new Proveedor("Tech SA", "tech@mail.com", "4444-4444");
const articulo1 = new Articulo("Notebook", 120000, proveedor1);
console.log(`(8) Teléfono del proveedor:`, articulo1.telefono());


// === DOM ===

// 9. Cambiar el texto del título
function cambiar() {
  const titulo = document.getElementById("titulo");
  titulo.textContent = "Hola Mundo con Javascript";
}

// 10. Cambiar color y centrar el título
function cambiarEstilo() {
  const titulo = document.getElementById("titulo");
  titulo.style.color = "red";
  titulo.style.textAlign = "center";
}

// 11. Crear un nuevo div dinámicamente
function creaDiv() {
  const nuevoDiv = document.createElement("div");
  nuevoDiv.textContent = "Javascript permite crear páginas dinámicas.";
  nuevoDiv.style.backgroundColor = "red";
  nuevoDiv.style.color = "white";
  nuevoDiv.style.textAlign = "center";
  nuevoDiv.style.padding = "10px";
  nuevoDiv.style.marginTop = "10px";
  document.getElementById("contenedor").appendChild(nuevoDiv);
}
