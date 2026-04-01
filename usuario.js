class Usuario {
    constructor(nombre,email,rol = "cliente"){
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo(){
        return `Hola mi nombre es ${this.nombre} soy un ${this.rol} , mi email es ${this.email}`;
    }

    desactivar(){
        this.activo = false;
        return `El usuario ${this.nombre} ha sido desactivado.`

    }

    resumen(){
        let estado = this.activo?"activo":"inactivo";
         return `Nombre: ${this.nombre}, Email: ${this.email}, Rol: ${this.rol}, Estado: ${estado}`;
    }
}


class UsuarioVIP extends Usuario{
    constructor(nombre,email,membresia){
        super(nombre, email, "cliente VIP");
        this.membresia = membresia;
    }

    saludo(){
        return `${super.saludo()} con membresia ${this.membresia}`;
    }

    beneficios(){
        return `El usuario con membresia ${this.membresia} tiene acceso a descuentos especiales.`
    }

}
module.exports = { Usuario, UsuarioVIP };