const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3000;

app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                frameSrc: ['https://www.google.com'],
            },
        },
    })
);

app.use(
    cors({
        origin: 'http://localhost:4000',
        methods: ['POST'],
        allowedHeaders: ['Content-Type'],
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
        return res.status(403).send('Forbidden');
    }
    next();
});

app.post('/api/form', (req, res) => {
    console.log('Form data received:', req.body);
    res.json({ status: 'ok', message: 'Form received' });
});

app.post('/api/question', (req, res) => {
    console.log('Question data received:', req.body);
    res.json({ status: 'ok', message: 'Question received' });
});

// app.use(express.static('dist'));
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
