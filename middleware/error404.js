/**app.use((req, res) => {
    res.status(404).json({ message: 'Endopoint non trovato' });
}); **/

function notFound(req, res, next) {
    res.status(404).json({ message: 'Endpoint non trovato' });
}
module.exports = notFound;