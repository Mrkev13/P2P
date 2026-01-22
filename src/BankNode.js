const net = require('net');
const CONFIG = require('./config/Config');
const CommandFactory = require('./commands/CommandFactory');

/**
 * P2P BANK NODE - DESIGN PATTERNS EDITION
 * Cílená známka: 1-2
 * Implementuje striktní OOP návrhové vzory dle zadání.
 */

class BankNode {
    start() {
        // =============================================================
        // HLAVNÍ SERVER (Client Handler)
        // =============================================================
        const server = net.createServer((socket) => {
            socket.on('data', async (data) => {
                const line = data.toString().trim();
                if (!line) return;
                console.log(`[REQ] ${line}`);

                const parts = line.split(/\s+/);
                const cmdCode = parts[0].toUpperCase();
                const args = parts.slice(1);

                // Použití Factory pro získání Commandu
                const command = CommandFactory.create(cmdCode);
                let response;

                if (command) {
                    try {
                        response = await command.execute(args);
                    } catch (e) {
                        response = `ER Interní chyba: ${e.message}`;
                    }
                } else {
                    response = `ER Neznámý příkaz ${cmdCode}`;
                }

                socket.write(response + '\r\n');
                console.log(`[RES] ${response}`);
            });

            socket.on('error', (e) => console.error("Socket error:", e.message));
        });

        server.listen(CONFIG.PORT, () => {
            console.log(`BANK NODE STARTED | IP: ${CONFIG.MY_IP} | PORT: ${CONFIG.PORT}`);
        });
    }
}

// Spuštění
if (require.main === module) {
    new BankNode().start();
}

module.exports = BankNode;
