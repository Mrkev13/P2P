class IStorageStrategy {
    load() { throw new Error("Method 'load' must be implemented."); }
    save(data) { throw new Error("Method 'save' must be implemented."); }
}

module.exports = IStorageStrategy;
