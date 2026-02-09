class cuentaBancaria {
    constructor(numeroCuenta, saldoInicial){
        this.numeroCuenta=numeroCuenta;
        this.saldo=saldoInicial;
        this.historial=[];

    }

    mostrarSaldo(){
        return this.saldo;
    }
    
    depositar(monto){
        if (monto <= 0){
            return "el monto debe ser mayor a cero";
        }
        this.saldo += monto;
        this.historial.push(`deposito: $${monto}`);
        return "deposito realizado ";
    }

    retirar (monto){
        if (monto <= 0){
            return "el monto debe ser mayor a cero";
        }
        if (monto > this.saldo){
            return "saldo insuficiente ";
        }
        this.saldo -= monto;
        this.historial.push(`retiro: $${monto}`)
        return "retiro realizado";
    }

    mostrarHistorial (){
        return this.historial;
    }
}