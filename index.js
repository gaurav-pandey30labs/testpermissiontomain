const http = require('http');
const url = require('url');
const PORT = process.env.PORT || 3000;

const authRoutes = require('./routes/authRoutes');

function sendJSON(res, status, payload) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
    const parsed = url.parse(req.url, true);
    const pathname = parsed.pathname;
    const method = req.method;

    // Collect body for POST/PUT
    let body = {};
    if (method === 'POST' || method === 'PUT') {
        let raw = '';
        req.on('data', chunk => raw += chunk);
        await new Promise(resolve => req.on('end', resolve));
        try {
            body = raw ? JSON.parse(raw) : {};
        } catch (e) {
            return sendJSON(res, 400, { error: 'Invalid JSON' });
        }
    }

    // Delegate to route handler
    try {
        const handled = await authRoutes.handle(pathname, method, body, req, res, sendJSON);
        if (handled) return;
    } catch (err) {
        console.error('Route error:', err);
        return sendJSON(res, 500, { error: 'Internal server error' });
    }

    sendJSON(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

function gracefulShutdown() {
    console.log('Received shutdown signal, shutting down gracefully...');
    server.close(() => {
        console.log('Closed out remaining connections.');
        process.exit(0);
    });
}

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

