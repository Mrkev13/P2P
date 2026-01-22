const ICommand = require('./ICommand');
const BankContext = require('../core/BankContext');
const CONFIG = require('../config/Config');

class CreateAccountCommand extends ICommand {
    async execute(args) {
        try {
            const id = BankContext.getInstance().createAccount();
            return `AC ${id}/${CONFIG.MY_IP}`;
        } catch (e) { return `ER ${e.message}`; }
    }
}

module.exports = CreateAccountCommand;
