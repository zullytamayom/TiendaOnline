class Usuario {
    constructor(nombre,email,rol){
        this.nombre = nombre;
        this.email = email;
        rol = "cliente";
        activo = true;
    }

    saludo(){
        return `Hola mi nombre es ${nombre} y soy un ${cliente}`;
    }

    desactivar(){

    }
}

class UsuarioVIP extends Usuario{
    constructor(nombre,email,membresia){
        super(nombre,email)
        this.membresia = membresia
    }

}