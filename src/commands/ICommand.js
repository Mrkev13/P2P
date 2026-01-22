class ICommand {
    async execute(args) { throw new Error("Execute not implemented"); }
}

module.exports = ICommand;
