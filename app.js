const express = require(`express`);
const postsRouter = require('./routers/posts');
const notFound = require('./middleware/error404');
const errorHandler = require('./middleware/error500');
const connection = require('./config/db');

const app = express();
const port = 3000;
app.use(express.json());
app.use(express.static('public'));

app.use('/posts', postsRouter);

app.get('/', (req, res) => {
    res.send('Server del mio blog');
});


//gestione errori con middleware
app.get('/errore', (req, res, next) => {
    next(new Error('Errore di prova'));
});
app.use(notFound);
app.use(errorHandler);


app.listen(port, () => {
    console.log(`Server in ascolto sulla porta ${port}`);
});