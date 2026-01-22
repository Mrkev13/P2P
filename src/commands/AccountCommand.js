const ICommand = require('./ICommand');
const BankContext = require('../core/BankContext');
const NetworkProxy = require('../network/NetworkProxy');
const CONFIG = require('../config/Config');

// Abstraktní předek pro příkazy s účty (AD, AW, AB, AR)
// Obsahuje logiku rozhodování LOCAL vs PROXY

class AccountCommand extends ICommand {
    constructor(commandCode) {
        super();
        this.code = commandCode;
    }

    async execute(args) {
        // args je pole argumentů, např. ["10000/127.0.0.1", "500"]
        // Pokud args přišlo jako string z BankNode (původní implementace), musíme to ošetřit.
        // Ale v nové implementaci BankNode (kterou budu psát) se dělá split, takže args bude pole.
        // Pro jistotu podporuji obojí, nebo se spolehnu na to, že BankNode pošle pole.
        
        let argsArray = Array.isArray(args) ? args : (args ? args.split(/\s+/) : []);

        if (!argsArray[0] || !argsArray[0].includes('/')) return "ER Špatný formát účtu.";

        const [idStr, ip] = argsArray[0].split('/');
        const id = parseInt(idStr);
        const amount = argsArray[1] ? parseInt(argsArray[1]) : null;

        // Validace
        if (isNaN(id)) return "ER ID není číslo.";

        // --- PROXY LOGIC ---
        if (ip !== CONFIG.MY_IP && ip !== '127.0.0.1' && ip !== 'localhost') {
            const cmdStr = amount !== null ? `${this.code} ${argsArray[0]} ${amount}` : `${this.code} ${argsArray[0]}`;
            return await NetworkProxy.sendCommand(ip, cmdStr);
        }

        // --- LOCAL LOGIC ---
        const bank = BankContext.getInstance();
        try {
            switch (this.code) {
                case 'AD':
                    if (amount < 0 || isNaN(amount)) return "ER Špatná částka.";
                    bank.updateBalance(id, amount);
                    return "AD";
                case 'AW':
                    if (amount < 0 || isNaN(amount)) return "ER Špatná částka.";
                    // Pro výběr pošleme zápornou hodnotu do updateBalance, ale nejdřív check
                    if (bank.getAccount(id) < amount) return "ER Nedostatek peněz.";
                    bank.updateBalance(id, -amount);
                    return "AW";
                case 'AB':
                    return `AB ${bank.getAccount(id)}`;
                case 'AR':
                    bank.deleteAccount(id);
                    return "AR";
                default:
                    return "ER Neznámá operace.";
            }
        } catch (e) {
            return `ER ${e.message}`;
        }
    }
}

module.exports = AccountCommand;
