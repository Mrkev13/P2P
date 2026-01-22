const fs = require('fs');
const IStorageStrategy = require('./IStorageStrategy');

class JsonStorageStrategy extends IStorageStrategy {
    constructor(filepath) {
        super();
        this.filepath = filepath;
    }

    load() {
        try {
            if (fs.existsSync(this.filepath)) {
                return JSON.parse(fs.readFileSync(this.filepath, 'utf8'));
            }
        } catch (e) { console.error("Chyba čtení DB:", e.message); }
        return { accounts: {}, nextId: 10000 };
    }

    save(data) {
        fs.writeFileSync(this.filepath, JSON.stringify(data, null, 2));
    }
}

module.exports = JsonStorageStrategy;
