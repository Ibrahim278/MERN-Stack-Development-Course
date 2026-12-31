const express = require('express');
const {
    getAll,
    getAllBlogs,
    searchByTitle,
    getPosts,
    getPostById,
    getCategories,
    createPost,
    updatePost,
    deletePost,
} = require('./controllers/postController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Project Blog API',
        routes: [
            'GET /api/blogs',
            'GET /api/posts/all',
            'GET /api/posts/search/title?title=...',
            'GET /api/posts',
            'GET /api/posts/categories',
            'GET /api/posts/:id',
            'POST /api/posts',
            'PUT /api/posts/:id',
            'DELETE /api/posts/:id',
        ],
    });
});

app.get('/api/posts/categories', getCategories);
app.get('/api/posts/all', getAll);
app.get('/api/blogs', getAllBlogs);
app.get('/api/posts/search/title', searchByTitle);
app.get('/api/posts', getPosts);
app.get('/api/posts/:id', getPostById);
app.post('/api/posts', createPost);
app.put('/api/posts/:id', updatePost);
app.delete('/api/posts/:id', deletePost);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Project Blog API is running on http://localhost:${PORT}`);
});
