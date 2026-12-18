const express = require('express');
const bodyParser = require('body-parser');
const koneksi = require('./config/database');
const app = express();
const cors = require('cors');
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

//mengambil semua data karyawan
app.get('/accounts', (req, res) => {
    const querySql = 'SELECT * FROM karyawan';

    koneksi.query(querySql, (err, rows) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to retrieve employee data'
            });
        }

        res.status(200).json({
            success: true,
            data: rows
        });
    });
});

//menambahkan data karyawan
app.put('/accounts', (req, res) => {
    const { name, email, role, pass } = req.body;

    if (!name || !email || !role || !pass) {
        return res.status(400).json({
            message: 'All field must be filled!!'
        });
    }

    const querySql = 'INSERT INTO karyawan SET ?';

    const data = {
        name,
        email,
        role,
        pass
    };

    koneksi.query(querySql, data, (err, rows) => {
        if (err) {
            console.error('INSERT error:', err);
            return res.status(500).json({
                message: 'Failed to add account data',
                error: err.sqlMessage || err.code
            });
        }

        //notifikasi jika data berhasil ditambahkan
        res.status(201).json({
            success: true,
            message: 'Account created successfully'
        });
    });
});

//validasi email dan password
app.post('/accounts', (req, res) => {
    const { name, email, role, pass } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            message: 'Invalid email format'
        });
    }
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,72}$/;

    if (!passwordRegex.test(pass.trim())) {
        return res.status(400).json({
            message: 'Invalid password format'
        });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 