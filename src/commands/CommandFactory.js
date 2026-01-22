const BankCodeCommand = require('./BankCodeCommand');
const BankAmountCommand = require('./BankAmountCommand');
const BankNumberCommand = require('./BankNumberCommand');
const CreateAccountCommand = require('./CreateAccountCommand');
const AccountCommand = require('./AccountCommand');

// =============================================================
// PATTERN: FACTORY METHOD (Továrna)
// =============================================================
// Rozhoduje, jaký objekt Command vytvořit na základě textu.

class CommandFactory {
    static create(commandCode) {
        switch (commandCode) {
            case 'BC': return new BankCodeCommand();
            case 'BA': return new BankAmountCommand();
            case 'BN': return new BankNumberCommand();
            case 'AC': return new CreateAccountCommand();
            case 'AD': return new AccountCommand('AD');
            case 'AW': return new AccountCommand('AW');
            case 'AB': return new AccountCommand('AB');
            case 'AR': return new AccountCommand('AR');
            default: return null;
        }
    }
}

module.exports = CommandFactory;
