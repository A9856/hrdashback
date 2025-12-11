require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve uploads as static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/applicants', require('./routes/applicants'));
app.use('/api/documents', require('./routes/documents'));
app.use("/api/departments", require("./routes/departments"));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employees'));
app.use("/api/users", require("./routes/users"));
// health
app.get('/api/health', (req, res) => res.json({ ok: true }));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
