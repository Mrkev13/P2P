const ICommand = require('./ICommand');
const CONFIG = require('../config/Config');

class BankCodeCommand extends ICommand {
    async execute(args) { return `BC ${CONFIG.MY_IP}`; }
}

module.exports = BankCodeCommand;
