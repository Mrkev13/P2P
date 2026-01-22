const CONFIG = require('../config/Config');
const JsonStorageStrategy = require('../storage/JsonStorageStrategy');

// =============================================================
// PATTERN: SINGLETON (Jádro banky)
// =============================================================
// Zaručuje, že existuje pouze jedna instance banky s penězi.

class BankContext {
    constructor() {
        if (BankContext.instance) {
            return BankContext.instance;
        }
        this.strategy = new JsonStorageStrategy(CONFIG.DB_FILE);
        const data = this.strategy.load();
        this.accounts = data.accounts;
        this.nextId = data.nextId;
        BankContext.instance = this;
    }

    static getInstance() {
        if (!BankContext.instance) {
            BankContext.instance = new BankContext();
        }
        return BankContext.instance;
    }

    // Metody pro práci s daty
    persist() {
        this.strategy.save({ accounts: this.accounts, nextId: this.nextId });
    }

    createAccount() {
        const id = this.nextId++;
        this.accounts[id] = 0;
        this.persist();
        return id;
    }

    getAccount(id) {
        if (this.accounts[id] === undefined) throw new Error("Účet neexistuje.");
        return this.accounts[id]; // Vrací zůstatek
    }

    updateBalance(id, amount) {
        if (this.accounts[id] === undefined) throw new Error("Účet neexistuje.");
        this.accounts[id] += amount;
        this.persist();
    }

    deleteAccount(id) {
        if (this.accounts[id] === undefined) throw new Error("Účet neexistuje.");
        if (this.accounts[id] !== 0) throw new Error("Nelze smazat účet s penězi.");
        delete this.accounts[id];
        this.persist();
    }

    getTotal() { return Object.values(this.accounts).reduce((a, b) => a + b, 0); }
    getCount() { return Object.keys(this.accounts).length; }
}

module.exports = BankContext;
