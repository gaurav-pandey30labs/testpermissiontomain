const authController = require('../controllers/authController');

async function handle(pathname, method, body, req, res, sendJSON) {
  // Simple route matching for MVC demo
  if (pathname === '/api/login' && method === 'POST') {
    await authController.login(body, req, res, sendJSON);
    return true;
  }

  // no matching route
  return false;
}

module.exports = { handle };
