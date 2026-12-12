require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const twilio = require('twilio');

const twilioClient =
  process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
    ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    : null;

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Ensure data.json exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
}

// Helper to read users from data.json
function getUsers() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Error reading data.json:', err.message);
    return [];
  }
}

// Helper to write users to data.json
function saveUsers(users) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

// MIME types dictionary
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  // Enable CORS so requests from Live Server (e.g. port 5500) also work
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // --- API: Get all users from data.json ---
  if (req.method === 'GET' && pathname === '/api/users') {
    const users = getUsers();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users));
    return;
  }

  // --- API: Sign up and save credentials into data.json ---
  if (req.method === 'POST' && pathname === '/api/signup') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const { firstName, lastName, email, phone, password } = JSON.parse(body || '{}');

        if (!firstName || !lastName || !email || !password) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'All required fields must be filled.' }));
          return;
        }

        const users = getUsers();
        const normalizedEmail = email.trim().toLowerCase();

        // Check if email already exists
        const exists = users.some(u => u.email && u.email.toLowerCase() === normalizedEmail);
        if (exists) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'User with this email already exists.' }));
          return;
        }

        const newUser = {
          id: 'usr_' + Date.now(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: normalizedEmail,
          phone: (phone || '').trim(),
          password: password,
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        saveUsers(users);

        console.log(`[SIGN UP] New user saved to data.json: ${newUser.email}`);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: 'Account created and saved to data.json successfully!',
          user: newUser
        }));
      } catch (err) {
        console.error('Sign up error:', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Server error processing signup.' }));
      }
    });
    return;
  }

  // --- API: Send Emergency SMS via Twilio ---
  if (req.method === 'POST' && pathname === '/api/emergency-sms') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        if (!twilioClient || !process.env.TWILIO_PHONE_NUMBER || !process.env.EMERGENCY_RECEIVER_PHONE) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Twilio is not configured on the server.' }));
          return;
        }

        const { group, units, hospital, phone, requiredBy } = JSON.parse(body || '{}');
        if (!group || !hospital || !phone) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Missing required emergency details.' }));
          return;
        }

        const smsBody =
          process.env.TWILIO_TRIAL_BODY || 'sms_appointment_reminders';

        const message = await twilioClient.messages.create({
          body: smsBody,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: process.env.EMERGENCY_RECEIVER_PHONE,
        });

        console.log(`[EMERGENCY SMS] Sent SID ${message.sid} to ${process.env.EMERGENCY_RECEIVER_PHONE}`);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, sid: message.sid }));
      } catch (err) {
        console.error('Twilio SMS error:', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: err.message || 'Failed to send SMS.' }));
      }
    });
    return;
  }

  // --- API: Login verification from data.json ---
  if (req.method === 'POST' && pathname === '/api/login') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const { email, password } = JSON.parse(body || '{}');
        const normalizedEmail = (email || '').trim().toLowerCase();

        const users = getUsers();
        const user = users.find(u => u.email && u.email.toLowerCase() === normalizedEmail && u.password === password);

        if (!user) {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid email or password.' }));
          return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: 'Login successful!',
          user
        }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Server error processing login.' }));
      }
    });
    return;
  }

  // --- Static File Serving (React dist/ with SPA fallback) ---
  const DIST_DIR = path.join(__dirname, 'dist');
  let safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');

  let filePath;
  if (fs.existsSync(DIST_DIR)) {
    const cleanRel = safePath === '/' || safePath === '\\' ? 'index.html' : safePath.replace(/^[/\\]+/, '');
    filePath = path.join(DIST_DIR, cleanRel);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      // Check root images/ if any, otherwise SPA fallback to dist/index.html
      const rootAsset = path.join(__dirname, cleanRel);
      if (cleanRel.startsWith('images') && fs.existsSync(rootAsset) && fs.statSync(rootAsset).isFile()) {
        filePath = rootAsset;
      } else {
        filePath = path.join(DIST_DIR, 'index.html');
      }
    }
  } else {
    if (safePath === '/' || safePath === '\\') {
      safePath = path.join('html', 'index.html');
    }
    filePath = path.join(__dirname, safePath);
    if (!fs.existsSync(filePath)) {
      const inHtmlPath = path.join(__dirname, 'html', safePath);
      if (fs.existsSync(inHtmlPath)) {
        filePath = inHtmlPath;
      }
    }
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`  One Drop Blood Bank Server running at:`);
  console.log(`  http://localhost:${PORT}`);
  console.log(`  User credentials saved directly into data.json`);
  console.log(`==================================================\n`);
});
