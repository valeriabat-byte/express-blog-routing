/* app.use((err, req, res, next) => {
    res.status(500).json({ messgae: 'Errore interno del server' });
}); */

function errorHandler(err, req, res, next) {
    res.status(500).json({ error: err.message });
}
module.exports = errorHandler;