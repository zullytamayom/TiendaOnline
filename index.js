const { Usuario, UsuarioVIP } = require('./usuario');
const { Producto, ProductoDigital } = require('./producto');


const usuario1 = new Usuario("Ana", "ana@mail.com");
const usuario2 = new Usuario("Carlos", "carlos@mail.com", "admin");
const usuarioVIP = new UsuarioVIP("Laura", "laura@gmail.com", "Gold");


const producto1 = new Producto("Laptop", 2000, "tecnologia");
const producto2 = new Producto("Silla", 300, "hogar");

const productoDigital1 = new ProductoDigital("Curso JS", 100, "mensual");
const productoDigital2 = new ProductoDigital("Ebook", 50, "de por vida");


console.log(usuario2.desactivar());


console.log("Precio con descuento:", producto1.aplicarDescuento(20));


console.log(producto1.tarjeta());
console.log(producto2.tarjeta());
console.log(productoDigital1.tarjeta());
console.log(productoDigital2.tarjeta());


console.log(usuario1.resumen());
console.log(usuario2.resumen());
console.log(usuarioVIP.resumen());