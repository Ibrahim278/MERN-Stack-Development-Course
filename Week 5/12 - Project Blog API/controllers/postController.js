const posts = require('../data/posts');

const defaultImage =
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85';

function getReadTime(detail) {
    const wordCount = detail.trim().split(/\s+/).length;
    return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

function getAllBlogs(req, res) {
    res.json(posts);
}

const getAll = getAllBlogs;

function searchByTitle(req, res) {
    const title = typeof req.query.title === 'string'
        ? req.query.title.trim().toLowerCase()
        : '';

    if (!title) {
        return res.status(400).json({
            error: 'A title query is required.',
        });
    }

    const matchingPosts = posts.filter((post) => post.title.toLowerCase().includes(title));
    res.json({
        posts: matchingPosts,
        total: matchingPosts.length,
    });
}

function getPosts(req, res) {
    const query = typeof req.query.query === 'string'
        ? req.query.query.trim().toLowerCase()
        : '';
    const category = typeof req.query.category === 'string'
        ? req.query.category
        : 'All';

    let result = posts.filter((post) => {
        const matchesQuery = query === ''
            || post.title.toLowerCase().includes(query)
            || post.body.toLowerCase().includes(query);
        const matchesCategory = category === 'All' || post.category === category;
        return matchesQuery && matchesCategory;
    });

    if (req.query.sort === 'oldest') {
        result = [...result].reverse();
    }

    if (req.query.sort === 'title-asc') {
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    if (req.query.sort === 'title-desc') {
        result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    }

    const matchingCount = result.length;
    const requestedPage = Number(req.query.page);
    const requestedPageSize = Number(req.query.pageSize);
    const pageSize = Number.isInteger(requestedPageSize) && requestedPageSize > 0
        ? requestedPageSize
        : 6;
    const pageCount = Math.max(1, Math.ceil(matchingCount / pageSize));
    const page = Number.isInteger(requestedPage) && requestedPage > 0
        ? Math.min(requestedPage, pageCount)
        : 1;
    const startIndex = (page - 1) * pageSize;

    res.json({
        posts: result.slice(startIndex, startIndex + pageSize),
        page,
        pageSize,
        pageCount,
        count: matchingCount,
        total: matchingCount,
    });
}

function getPostById(req, res) {
    const post = posts.find((item) => item.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'No post found.' });
    }

    res.json(post);
}

function getCategories(req, res) {
    const categories = [...new Set(posts.map((post) => post.category))];
    res.json({ categories });
}

function validatePostBody(body) {
    const requiredFields = ['title', 'body', 'detail', 'category'];
    const missingFields = requiredFields.filter(
        (field) => typeof body[field] !== 'string' || body[field].trim() === '',
    );

    return missingFields;
}

function createPost(req, res) {
    const missingFields = validatePostBody(req.body);

    if (missingFields.length > 0) {
        return res.status(400).json({
            error: 'Post validation failed.',
            missingFields,
        });
    }

    const detail = req.body.detail.trim();
    const image = typeof req.body.image === 'string' && req.body.image.trim()
        ? req.body.image.trim()
        : defaultImage;

    const post = {
        id: Math.max(0, ...posts.map((item) => item.id)) + 1,
        title: req.body.title.trim(),
        body: req.body.body.trim(),
        detail,
        category: req.body.category.trim(),
        author: typeof req.body.author === 'string' && req.body.author.trim()
            ? req.body.author.trim()
            : 'Ibrahim Irfan',
        readTime: getReadTime(detail),
        image,
        imageAlt: typeof req.body.imageAlt === 'string' && req.body.imageAlt.trim()
            ? req.body.imageAlt.trim()
            : 'Blog post cover image',
    };

    posts.push(post);
    res.status(201).json(post);
}

function updatePost(req, res) {
    const post = posts.find((item) => item.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'No post found.' });
    }

    const missingFields = validatePostBody(req.body);

    if (missingFields.length > 0) {
        return res.status(400).json({
            error: 'Post validation failed.',
            missingFields,
        });
    }

    const detail = req.body.detail.trim();

    Object.assign(post, {
        title: req.body.title.trim(),
        body: req.body.body.trim(),
        detail,
        category: req.body.category.trim(),
        author: typeof req.body.author === 'string' && req.body.author.trim()
            ? req.body.author.trim()
            : post.author,
        readTime: getReadTime(detail),
        image: typeof req.body.image === 'string' && req.body.image.trim()
            ? req.body.image.trim()
            : post.image,
        imageAlt: typeof req.body.imageAlt === 'string' && req.body.imageAlt.trim()
            ? req.body.imageAlt.trim()
            : post.imageAlt,
    });

    res.json(post);
}

function deletePost(req, res) {
    const index = posts.findIndex((item) => item.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: 'No post found.' });
    }

    const [deletedPost] = posts.splice(index, 1);
    res.status(200).json({
        message: 'Post deleted successfully.',
        post: deletedPost,
    });
}

module.exports = {
    getAll,
    getAllBlogs,
    searchByTitle,
    getPosts,
    getPostById,
    getCategories,
    createPost,
    updatePost,
    deletePost,
};
