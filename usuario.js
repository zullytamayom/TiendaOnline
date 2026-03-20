class Usuario {
    constructor(nombre,email,rol){
        this.nombre = nombre;
        this.email = email;
        this.rol = "cliente";
        this.activo = true;
    }

    saludo(){
        return `Hola mi nombre es ${this.nombre} soy un ${this.rol} , mi email es ${this.email}`;
    }

    desactivar(){
        this.activo = false;
        return `El usuario ${this.name} ha sido desactivado.`

    }

    resumen(){
        let estado = this.activo?"activo":"inactivo";
         return `Nombre: ${this.nombre}, Email: ${this.email}, Rol: ${this.rol}, Estado: ${estado}`;
    }
}

const usuario1 = new Usuario("Ana", "ana@mail.com");
const usuario2 = new Usuario("Carlos", "carlos@mail.com", "admin");

console.log(usuario1.saludo());
console.log(usuario1.resumen());

console.log(usuario2.saludo());
console.log(usuario2.resumen());

class UsuarioVIP extends Usuario{
    constructor(nombre,email,membresia){
        super(nombre,email,"VIP")
        this.membresia = membresia
    }

    saludo(){
        return `${super.saludo()} con membresia ${this.membresia}`;
    }

    beneficios(){
        return `El usuario con membresia ${this.membresia} tiene acceso a descuentos especiales.`
    }

}

let usuariovip1 = new UsuarioVIP("Laura","laura@gmail.com","Gold");

console.log(usuariovip1.saludo());
console.log(usuariovip1.resumen());
console.log(usuariovip1.desactivar());
console.log(usuariovip1.resumen());
console.log(usuariovip1.beneficios());