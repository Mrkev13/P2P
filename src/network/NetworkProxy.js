const net = require('net');
const CONFIG = require('../config/Config');

// =============================================================
// PATTERN: PROXY (Síťová komunikace)
// =============================================================
// Zastupuje vzdálenou banku. Pokud je IP cizí, posílá data po síti.

class NetworkProxy {
    static async sendCommand(targetIp, commandString) {
        return new Promise((resolve) => {
            const socket = new net.Socket();
            let resolved = false;

            socket.setTimeout(CONFIG.TIMEOUT);

            socket.connect(CONFIG.PORT, targetIp, () => {
                console.log(`[PROXY OUT] -> ${targetIp}: ${commandString}`);
                socket.write(commandString + '\r\n');
            });

            socket.on('data', (data) => {
                resolved = true;
                resolve(data.toString().trim());
                socket.destroy();
            });

            socket.on('error', (e) => {
                if (!resolved) resolve(`ER Chyba spojení: ${e.message}`);
                resolved = true;
            });

            socket.on('timeout', () => {
                if (!resolved) resolve("ER Timeout vzdálené banky.");
                socket.destroy();
                resolved = true;
            });
        });
    }
}

module.exports = NetworkProxy;
