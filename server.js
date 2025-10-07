const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

// ✅ Predefined users
const users = {};

// Add admin
users["admin"] = { username: "admin", password: "1234", role: "admin" };

// Add user1 to user11
for (let i = 1; i <= 11; i++) {
  const uname = `user${i}`;
  users[uname] = { username: uname, password: "1234", role: "user" };
}

// ✅ Login route
app.post('/api/login', (req, res) => {
  const { username, password, deviceInfo } = req.body;
  console.log(`[LOGIN ATTEMPT] User: ${username}, Device: ${deviceInfo}`);

  const user = users[username?.toLowerCase()];

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  // Simulate token (in real app use JWT)
  const token = Math.random().toString(36).substring(2);

  console.log(`[LOGIN SUCCESS] ${username} logged in.`);
  return res.json({
    message: 'Login successful',
    token,
    role: user.role
  });
});

// ✅ Serve main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/login.html');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
