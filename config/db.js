//configurazione della connessione
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'express_blog',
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