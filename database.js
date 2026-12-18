const mysql = require('mysql');

//buat konfigurasi koneksi ke database 
const koneksi = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'cobadb'
});

//cek koneksi ke database 
koneksi.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }

    console.log('MySQL Connected...');
});

module.exports = koneksi;