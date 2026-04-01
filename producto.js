class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return (this.precio * 1.19).toFixed(2);
    }

    aplicarDescuento(porcentaje) {
        const descuento = this.precio * (porcentaje / 100);
        return this.precio - descuento;
    }

    resumen() {
        return `Producto: ${this.nombre}, Categoría: ${this.categoria}, Precio: ${this.precio}`;
    }

    tarjeta() {
        return `${this.nombre} (${this.categoria}) - Precio con IVA: ${this.calcularTotal()}`;
    }
}

class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio, "digital");
        this.licencia = licencia;
    }

    calcularTotal() {
        return this.precio;
    }

    tarjeta() {
        return `${this.nombre} (Digital - ${this.licencia}) - Precio: ${this.precio}`;
    }
}

module.exports = { Producto, ProductoDigital };