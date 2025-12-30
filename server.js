const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const dbPath = path.join(__dirname, 'database.sqlite');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Conectar a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err.message);
    } else {
        console.log('✅ Conectado a la base de datos SQLite');
    }
});

// ============================================
// API ROUTES - PRODUCTOS
// ============================================

// Obtener todos los productos
app.get('/api/products', (req, res) => {
    const sql = 'SELECT * FROM products ORDER BY created_at DESC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ products: rows });
    });
});

// Obtener un producto por ID
app.get('/api/products/:id', (req, res) => {
    const sql = 'SELECT * FROM products WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Producto no encontrado' });
            return;
        }
        res.json({ product: row });
    });
});

// Obtener productos por categoría
app.get('/api/products/category/:category', (req, res) => {
    const sql = 'SELECT * FROM products WHERE category = ? ORDER BY created_at DESC';
    db.all(sql, [req.params.category], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ products: rows });
    });
});

// Crear un nuevo producto
app.post('/api/products', (req, res) => {
    const { name, description, image_url, category, price } = req.body;
    const sql = 'INSERT INTO products (name, description, image_url, category, price) VALUES (?, ?, ?, ?, ?)';
    
    db.run(sql, [name, description, image_url, category, price], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ 
            message: 'Producto creado exitosamente',
            id: this.lastID 
        });
    });
});

// ============================================
// API ROUTES - CONTACTO
// ============================================

// Obtener todos los mensajes de contacto
app.get('/api/contacts', (req, res) => {
    const sql = 'SELECT * FROM contacts ORDER BY created_at DESC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ contacts: rows });
    });
});

// Enviar mensaje de contacto
app.post('/api/contacts', (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
        res.status(400).json({ error: 'Todos los campos son requeridos' });
        return;
    }

    const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
    
    db.run(sql, [name, email, message], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ 
            message: 'Mensaje enviado exitosamente',
            id: this.lastID 
        });
    });
});

// Marcar mensaje como leído
app.put('/api/contacts/:id/read', (req, res) => {
    const sql = 'UPDATE contacts SET read = 1 WHERE id = ?';
    db.run(sql, [req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Mensaje marcado como leído' });
    });
});

// ============================================
// API ROUTES - UBICACIONES
// ============================================

// Obtener todas las ubicaciones
app.get('/api/locations', (req, res) => {
    const sql = 'SELECT * FROM locations ORDER BY name ASC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ locations: rows });
    });
});

// Obtener una ubicación por ID
app.get('/api/locations/:id', (req, res) => {
    const sql = 'SELECT * FROM locations WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Ubicación no encontrada' });
            return;
        }
        res.json({ location: row });
    });
});

// ============================================
// API ROUTES - BLOG
// ============================================

// Obtener todos los posts del blog
app.get('/api/blog', (req, res) => {
    const sql = 'SELECT * FROM blog_posts ORDER BY created_at DESC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ posts: rows });
    });
});

// Obtener un post por ID
app.get('/api/blog/:id', (req, res) => {
    const sql = 'SELECT * FROM blog_posts WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Post no encontrado' });
            return;
        }
        res.json({ post: row });
    });
});

// Crear un nuevo post
app.post('/api/blog', (req, res) => {
    const { title, content, video_url, image_url } = req.body;
    const sql = 'INSERT INTO blog_posts (title, content, video_url, image_url) VALUES (?, ?, ?, ?)';
    
    db.run(sql, [title, content, video_url, image_url], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ 
            message: 'Post creado exitosamente',
            id: this.lastID 
        });
    });
});

// ============================================
// SERVER START
// ============================================

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📡 API disponible en http://localhost:${PORT}/api`);
});

// Manejo de errores
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('✅ Conexión a la base de datos cerrada.');
        process.exit(0);
    });
});

