const users = [
    { id: 1, name: 'Amina' },
    { id: 2, name: 'Bilal' },
];

function getUsers(req, res) {
    res.json(users);
}

function getUserById(req, res) {
    const user = users.find((item) => item.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
}

module.exports = {
    getUsers,
    getUserById,
};
