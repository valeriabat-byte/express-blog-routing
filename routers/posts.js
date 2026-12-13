const express = require('express');
const connection = require('../config/db');

const router = express.Router();

const posts = [
    { id: 1, title: 'Primo post' },
    { id: 2, title: 'Secondo post' }
];

//lettura dei post
router.get('/', (req, res) => {
    //res.json(posts);
    const sql = 'SELECT * FROM posts';
    connection.query(sql, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    const postId = Number(req.params.id);

    /**    if (postId === '1') {
            res.json({ id: 1, title: 'Primo post' });
        } else if (postId === '2') {
            res.json({ id: 2, title: 'Secondo post' });
        } else {
            res.status(400).json({ message: 'Post non trovato' });
        }
    });*/

    /*const post = posts.find(p => p.id === postId);
    if (!post) {
        res.status(404).json({ message: 'Post non trovato' });
    }
    res.json(post);*/

    const sql = `SELECT posts.*, tags.label
                FROM posts
                JOIN post_tag ON posts.id = post_tag.post_id
                JOIN tags ON post_tag.tag_id = tags.id
                WHERE posts.id = ? `;                       //usiamo i backtick per andare a capo
    connection.query(sql, [postId], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Post non trovato' });
        }
        const { label, ...postData } = results[0];            //cosi facendo solo label viene escluso dalla copia
        const post = {
            ...postData,
            tags: results.map(row => row.label)
        };
        res.json(post);
    })
});

//creazione di un post
router.post('/', (req, res) => {
    const newPost = {
        id: posts.length + 1,
        title: req.body.title
    };

    posts.push(newPost);
    res.status(201).json(newPost);
})

//modifica di un post
router.put('/:id', (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        res.status(404).json({ message: 'Post non trovato' });
    }
    if (!req.body.title) {
        res.status(404).json({ message: 'Titolo obbligatorio' });
    }

    post.title = req.body.title;
    res.json(post);
})

//cancellazione di un post
router.delete('/:id', (req, res, next) => {
    const postId = Number(req.params.id);
    if (!Number.isInteger(postId) || postId <= 0) {
        return res.status(400).json({ message: 'ID post non valido' });
    }

    const sql = `DELETE
                FROM posts
                WHERE id = ? `;
    connection.query(sql, [postId], (err, post_del) => {
        if (err) return next(err);
        if (post_del.affectedRows === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json({
            message: `Post eliminato correttamente. Numero di post eliminati: ${post_del.affectedRows}`
        });
    });
});

module.exports = router;