const { Conta } = require('./conta');

describe('Conta', () => {
    let conta1;
    let conta2;

    beforeEach(() => {
        conta1 = new Conta('João', 1000);
        conta2 = new Conta('Maria', 2000);
    });

    test('should deposit correctly', () => {
        conta1.depositar(500);
        expect(conta1.saldo).toBe(1500);
    });

    test('should throw error for negative deposit', () => {
        expect(() => conta1.depositar(-100)).toThrow('O valor do depósito deve ser positivo.');
    });

    test('should withdraw correctly', () => {
        conta1.sacar(500);
        expect(conta1.saldo).toBe(500);
    });

    test('should throw error for overdraft', () => {
        expect(() => conta1.sacar(2000)).toThrow('Saldo insuficiente para saque.');
    });

    test('should transfer correctly', () => {
        conta1.transferir(500, conta2);
        expect(conta1.saldo).toBe(500);
        expect(conta2.saldo).toBe(2500);
    });

    test('should throw error for invalid transfer amount', () => {
        expect(() => conta1.transferir(-100, conta2)).toThrow('O valor da transferência deve ser positivo.');
    });

    test('should throw error for insufficient funds during transfer', () => {
        expect(() => conta1.transferir(2000, conta2)).toThrow('Saldo insuficiente para transferência.');
    });
});