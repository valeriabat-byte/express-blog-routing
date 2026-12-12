const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
    res.json([
        { id: 1, title: 'Primo post' },
        { id: 2, title: 'Secondo post' },

    ]);
});

module.exports = router;