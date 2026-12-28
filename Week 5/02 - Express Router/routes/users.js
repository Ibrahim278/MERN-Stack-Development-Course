const express = require('express');

const router = express.Router();
const users = [
    { id: 1, name: 'Amina' },
    { id: 2, name: 'Bilal' },
];

router.get('/', (req, res) => {
    res.json(users);
});

router.get('/:id', (req, res) => {
    const user = users.find((item) => item.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
});

module.exports = router;
