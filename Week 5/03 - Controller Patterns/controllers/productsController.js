const products = [
    { id: 1, name: 'Notebook', price: 4.5 },
    { id: 2, name: 'Pen', price: 1.25 },
];

function getProducts(req, res) {
    res.json(products);
}

function getProductById(req, res) {
    const product = products.find((item) => item.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
}

module.exports = {
    getProducts,
    getProductById,
};
