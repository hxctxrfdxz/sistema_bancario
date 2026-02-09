let cuenta1 = new cuentaBancaria("001-123", 200);
let cliente1 = new Cliente("Hector Matias", "1234567890", cuenta1);



function verSaldo(){
    console.log(cliente1.verInformacion());  // Agregar un log
    alert(cliente1.verInformacion());
}
function depositar(){
    let monto=Number(prompt("ingresar el monto a depositar "));
    let mensaje = cliente1.cuenta.depositar(monto);
    alert(mensaje);
}
function retirar(){
    let monto=Number(prompt("ingresar el monto a retirar "));
    let mensaje = cliente1.cuenta.retirar(monto);
    alert(mensaje);
}
