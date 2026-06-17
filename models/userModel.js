// Simple in-memory user model for demonstration
const users = [
  { id: 1, username: 'test', password: 'password', email: 'test@example.com' }
];

function findByUsername(username) {
  return users.find(u => u.username === username) || null;
}

module.exports = { findByUsername };
