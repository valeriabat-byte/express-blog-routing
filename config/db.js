//configurazione della connessione
const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
});

//verifica di connessione con stampa in console
connection.connect((err) => {
    if (err) {
        console.log('Errore di connessione', err);
        return;     //se c'è err, stop
    }
    console.log('Connesso a MySQL');
});

module.exports = connection;