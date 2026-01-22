const ICommand = require('./ICommand');
const BankContext = require('../core/BankContext');

class BankAmountCommand extends ICommand {
    async execute(args) { return `BA ${BankContext.getInstance().getTotal()}`; }
}

module.exports = BankAmountCommand;
