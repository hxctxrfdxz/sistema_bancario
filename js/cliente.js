class Cliente{
    constructor(nombre, cedula, cuenta){
        this.nombre=nombre;
        this.cedula=cedula;
        this.cuenta=cuenta;
    }
    verInformacion(){
        return `
        nombre: ${this.nombre}
        cedula: ${this.cedula}
        cuenta: ${this.cuenta.numeroCuenta}
        saldo: ${this.cuenta.mostrarSaldo()}`
    }
}