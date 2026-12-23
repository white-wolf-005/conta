class Conta {
    constructor(nome, saldoInicial) {
        this.nome = nome;
        this.saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor <= 0) {
            throw new Error('O valor do depósito deve ser positivo.');
        }
        this.saldo += valor;
    }

    sacar(valor) {
        if (valor <= 0) {
            throw new Error('O valor do saque deve ser positivo.');
        }
        if (valor > this.saldo) {
            throw new Error('Saldo insuficiente para saque.');
        }
        this.saldo -= valor;
    }

    transferir(valor, contaDestino) {
        if (valor <= 0) {
            throw new Error('O valor da transferência deve ser positivo.');
        }
        if (valor > this.saldo) {
            throw new Error('Saldo insuficiente para transferência.');
        }
        this.sacar(valor);
        contaDestino.depositar(valor);
    }
}

module.exports = { Conta };