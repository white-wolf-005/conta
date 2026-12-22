const conta = require('./conta');

const conta1 = new conta.Conta('João', 1000);
const conta2 = new conta.Conta('Maria', 2000);  

console.log(`Saldo inicial de ${conta1.nome}: R$ ${conta1.saldo}`);

conta1.depositar(500);
console.log(`Saldo após depósito de ${conta1.nome}: R$ ${conta1.saldo}`);

conta1.sacar(200);
console.log(`Saldo após saque de ${conta1.nome}: R$ ${conta1.saldo}`);

console.log(`Saldo inicial de ${conta2.nome}: R$ ${conta2.saldo}`); 

conta2.depositar(1000);
console.log(`Saldo após depósito de ${conta2.nome}: R$ ${conta2.saldo}`);   

conta2.sacar(500);
console.log(`Saldo após saque de ${conta2.nome}: R$ ${conta2.saldo}`);