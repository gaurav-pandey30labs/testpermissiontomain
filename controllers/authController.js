const userModel = require('../models/userModel');

async function login(body, req, res, sendJSON) {
  const { username, password } = body || {};
  if (!username || !password) {
    return sendJSON(res, 400, { error: 'username and password required' });
  }

  const user = userModel.findByUsername(username);
  if (!user || user.password !== password) {
    return sendJSON(res, 401, { error: 'Invalid credentials' });
  }

  // Issue a simple token for demo purposes (not secure)
  const token = Buffer.from(`${user.username}:${Date.now()}`).toString('base64');

  return sendJSON(res, 200, { message: 'Login successful', token, user: { id: user.id, username: user.username, email: user.email } });
}

module.exports = { login };
