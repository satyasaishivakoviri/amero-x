const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });
const { Client } = require('ssh2');
const conn = new Client();
conn.on('ready', () => {
    console.log('Connected to VPS');
    conn.exec('cd /var/www/amerox && git pull origin main && npm run build && pm2 restart all', (err, stream) => {
        if (err) throw err;
        stream.on('close', (code) => {
            console.log('Deploy completed with exit code: ' + code);
            conn.end();
        }).on('data', (d) => console.log('STDOUT: ' + d)).stderr.on('data', (d) => console.log('STDERR: ' + d));
    });
}).connect({ host: process.env.SSH_HOST, port: 22, username: process.env.SSH_USER, password: process.env.SSH_PASS });
