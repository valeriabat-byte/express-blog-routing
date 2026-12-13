const express = require(`express`);
const postsRouter = require('./routers/posts');

const app = express();
const port = 3000;
app.use(express.json());
app.use(express.static('public'));

app.use('/posts', postsRouter);

app.get('/', (req, res) => {
    res.send('Server del mio blog');
});

app.listen(port, () => {
    console.log(`Server in ascolto sulla porta ${port}`);
});