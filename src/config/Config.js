const os = require('os');

// Pomocná funkce (Utils)
function getMyIp() {
    const interfaces = os.networkInterfaces();
    for (const name in interfaces) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) return iface.address;
        }
    }
    return '127.0.0.1';
}

// --- KONFIGURACE (SSOT) ---
const CONFIG = {
    PORT: parseInt(process.argv[2] || 65525),
    TIMEOUT: parseInt(process.argv[3] || 5000),
    DB_FILE: 'bank_data.json',
    MY_IP: getMyIp()
};

module.exports = CONFIG;
