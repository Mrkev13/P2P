const ICommand = require('./ICommand');
const BankContext = require('../core/BankContext');

class BankNumberCommand extends ICommand {
    async execute(args) { return `BN ${BankContext.getInstance().getCount()}`; }
}

module.exports = BankNumberCommand;
