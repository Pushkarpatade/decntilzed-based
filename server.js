const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ===== HOME =====
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ===== PREDEFINED USER =====
const DEMO_USER = {
    username: "suraj77",
    password: "suraj77"
};

// ===== REGISTER (NO ERROR, JUST MESSAGE) =====
app.post('/register', (req, res) => {
    res.json({ message: "Demo mode: use suraj77 / suraj77" });
});

// ===== LOGIN =====
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === DEMO_USER.username && password === DEMO_USER.password) {
        return res.json({ message: "Login successful!" });
    }

    return res.json({ message: "Invalid username or password" });
});

// ===== CAMPAIGNS (UNCHANGED) =====
let campaigns = [];

app.post('/create-campaign', (req, res) => {
    const { title, goal, creator } = req.body;

    const campaign = {
        id: campaigns.length + 1,
        title,
        goal,
        creator,
        raised: 0
    };

    campaigns.push(campaign);

    res.json({ message: "Campaign created!", campaign });
});

app.get('/campaigns', (req, res) => {
    res.json(campaigns);
});

// ===== AUTO PORT =====
const server = app.listen(0, () => {
    const port = server.address().port;
    console.log(`🚀 Running at http://localhost:${port}`);
});