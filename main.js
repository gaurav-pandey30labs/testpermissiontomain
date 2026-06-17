const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });

    res.end(JSON.stringify({
        message: 'Node.js server is running',
        status: 'success'
    }));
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
