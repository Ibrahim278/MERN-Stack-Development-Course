const express = require('express');
const uploadsRouter = require('./routes/uploads');
const upload = require('./middleware/upload');
const { uploadPhotos } = require('./controllers/uploadController');
const uploadErrorHandler = require('./middleware/uploadErrorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.type('html').send(`<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Image Upload</title>
</head>
<body>
    <main>
        <h1>Upload an image</h1>
        <p>Choose a PNG or JPEG image up to 2 MB.</p>
        <form id="upload-form">
            <label for="image">Choose a file</label>
            <input id="image" name="image" type="file" accept="image/png,image/jpeg" required>
            <button type="submit">Upload</button>
        </form>
        <p id="result" role="status" aria-live="polite"></p>
    </main>
    <script>
        const form = document.querySelector('#upload-form');
        const result = document.querySelector('#result');

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const button = form.querySelector('button');
            button.disabled = true;
            result.textContent = 'Uploading...';

            try {
                const response = await fetch('/api/uploads/image', {
                    method: 'POST',
                    body: new FormData(form),
                });
                const data = await response.json();
                result.textContent = data.message || data.error || 'Upload failed.';
            } catch {
                result.textContent = 'Unable to reach the server. Please try again.';
            } finally {
                button.disabled = false;
            }
        });
    </script>
</body>
</html>`);
});

app.post('/upload/photos', upload.array('photos', 5), uploadPhotos);

app.use('/api/uploads', uploadsRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use(uploadErrorHandler);

app.listen(PORT, () => {
    console.log(`File Uploads lesson is running on http://localhost:${PORT}`);
});
