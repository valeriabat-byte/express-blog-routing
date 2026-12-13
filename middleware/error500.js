/* app.use((err, req, res, next) => {
    res.status(500).json({ messgae: 'Errore interno del server' });
}); */

function errorHandler(err, req, res, next) {
    res.status(500).json({
        message: 'errore interno'
    });
}
module.exports = errorHandler;