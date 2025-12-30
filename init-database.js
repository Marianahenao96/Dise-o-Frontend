const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // Tabla de productos
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        detailed_description TEXT,
        image_url TEXT,
        category TEXT,
        price REAL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabla de mensajes de contacto
    db.run(`CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        read INTEGER DEFAULT 0
    )`);

    // Tabla de ubicaciones/puntos de venta
    db.run(`CREATE TABLE IF NOT EXISTS locations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        phone TEXT,
        schedule TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabla de posts del blog
    db.run(`CREATE TABLE IF NOT EXISTS blog_posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        video_url TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insertar datos iniciales - Productos con descripciones profesionales
    const productsStmt = db.prepare(`INSERT OR IGNORE INTO products (name, description, image_url, category, price, detailed_description) VALUES (?, ?, ?, ?, ?, ?)`);
    
    productsStmt.run(
        'Mediterránea',
        'Tabla de quesos con selección mediterránea',
        './img/tablaDeQuesos1.png',
        'Tablas de Quesos',
        85000,
        'Una exquisita selección de quesos mediterráneos cuidadosamente curados, que transportan tus sentidos a las costas del sur de Europa. Esta tabla incluye quesos de cabra franceses, manchego español, feta griego y queso de oveja italiano, acompañados de aceitunas kalamata, tomates secos y miel artesanal. Perfecta para una tarde elegante o como entrante gourmet. Cada queso ha sido seleccionado por su calidad premium y su capacidad de complementarse perfectamente.'
    );
    
    productsStmt.run(
        'Mística',
        'Tabla de quesos con quesos seleccionados',
        './img/tablaDeQuesos2.png',
        'Tablas de Quesos',
        95000,
        'Una experiencia sensorial única con nuestra selección Mística, que combina quesos de texturas y sabores contrastantes. Esta tabla premium incluye quesos azules intensos, quesos cremosos de triple crema, quesos duros añejados y quesos de leche cruda. Acompañada de nueces caramelizadas, higos frescos, compota de membrillo y galletas artesanales. Ideal para paladares exigentes que buscan descubrir nuevas combinaciones de sabores.'
    );
    
    productsStmt.run(
        'Marquesa',
        'Tabla gourmet premium',
        './img/tablaDeQuesos3.png',
        'Tablas de Quesos',
        105000,
        'Nuestra tabla Marquesa es la elección más sofisticada para ocasiones especiales. Presenta una selección exclusiva de quesos artesanales europeos de denominación de origen protegida, incluyendo camembert de Normandía, roquefort francés, gouda añejo holandés y parmesano reggiano italiano. Complementada con prosciutto di Parma, salchichas artesanales, frutos secos seleccionados y panes especiales. Una verdadera obra maestra gastronómica que refleja elegancia y refinamiento en cada bocado.'
    );
    
    productsStmt.run(
        'Tabla Grande',
        'Tabla familiar para compartir',
        './img/tablaDeQuesos4.png',
        'Tablas de Quesos',
        150000,
        'La opción perfecta para compartir con familia y amigos. Nuestra Tabla Grande ofrece una generosa variedad de más de 12 tipos de quesos artesanales, desde quesos frescos hasta los más intensos y añejos. Incluye una amplia selección de embutidos premium, frutos secos variados, frutas frescas de temporada, mermeladas artesanales, miel local y una selección de panes y crackers especiales. Ideal para reuniones, celebraciones o simplemente disfrutar de una tarde especial con los seres queridos.'
    );
    
    productsStmt.run(
        'Madeira',
        'Selección especial de quesos',
        './img/tablaDeQuesos5.jpg',
        'Tablas de Quesos',
        110000,
        'Inspirada en la rica tradición quesera de Madeira, esta tabla presenta quesos con personalidad única y sabores marcados. Incluye quesos portugueses tradicionales, quesos de oveja curados, quesos con hierbas aromáticas y quesos ahumados artesanales. Acompañada de castañas portuguesas, dulce de membrillo, aceitunas variadas y vino de oporto para el maridaje perfecto. Una experiencia que combina tradición europea con toques contemporáneos, ideal para quienes aprecian la autenticidad y el sabor intenso.'
    );
    
    productsStmt.run(
        'Amaranto',
        'Tabla premium con quesos artesanales',
        './img/tablaDeQuesos6.jpg',
        'Tablas de Quesos',
        120000,
        'Nuestra tabla Amaranto es una celebración de los quesos artesanales más exclusivos. Esta selección premium incluye quesos de producción limitada, quesos de granjas locales seleccionadas, quesos con añejamiento especial y quesos de leche cruda con denominación de origen. Presentada con delicatessen premium como jamón ibérico, salmón ahumado, trufas negras, miel de flores silvestres y frutos secos gourmet. Cada elemento ha sido cuidadosamente elegido para crear una experiencia gastronómica inolvidable, perfecta para ocasiones que requieren lo mejor.'
    );
    
    productsStmt.run(
        'Quesos Artesanales',
        'Selección de quesos artesanales',
        './img/cheese.png',
        'Quesos',
        65000,
        'Una selección cuidadosa de quesos artesanales de producción local y regional. Esta variedad incluye quesos frescos de cabra, quesos semicurados, quesos de leche de vaca pasteurizada y quesos con hierbas. Cada queso representa el trabajo de maestros queseros que preservan técnicas tradicionales mientras innovan con nuevos sabores. Perfectos para incorporar en tus propias creaciones culinarias o disfrutar solos con pan artesanal y miel.'
    );
    
    productsStmt.run(
        'Carnes Curadas',
        'Variedad de carnes curadas',
        './img/rawMeats.png',
        'Carnes',
        75000,
        'Una selección premium de carnes curadas de la más alta calidad, incluyendo jamones ibéricos, prosciutto italiano, salchichones artesanales, chorizos españoles y coppas. Cada producto ha sido elaborado con métodos tradicionales de curación, garantizando sabores intensos y texturas perfectas. Estas carnes curadas son el complemento ideal para cualquier tabla de quesos, ofreciendo un contraste perfecto de sabores salados y ahumados que realzan la experiencia gastronómica.'
    );
    
    productsStmt.run(
        'Antipasto',
        'Selección de antipasto',
        './img/antipasto.png',
        'Antipasto',
        80000,
        'Una auténtica selección italiana de antipasto que incluye berenjenas en aceite, pimientos asados, alcachofas marinadas, aceitunas variadas, tomates secos y vegetales en conserva de la más alta calidad. Este acompañamiento mediterráneo aporta frescura, acidez y sabores herbáceos que complementan perfectamente cualquier selección de quesos. Ideal para crear una experiencia gastronómica completa inspirada en la cocina italiana tradicional.'
    );
    
    productsStmt.finalize();

    // Insertar datos iniciales - Ubicaciones
    const locationsStmt = db.prepare(`INSERT OR IGNORE INTO locations (name, address, phone, schedule, image_url) VALUES (?, ?, ?, ?, ?)`);
    
    locationsStmt.run('Envigado', 'Cll 37B Sur # 27A-71', '310 498 2121', 'Lunes a Sábado 10:00 AM - 8:00 PM', './img/Envigado.png');
    locationsStmt.run('Laureles', 'Cra 77 # 37-29', '310 498 2121', 'Lunes a Sábado 10:00 AM - 8:00 PM', './img/Laureles.png');
    locationsStmt.run('Aranjuez', 'Cra 47 # 92-26', '310 498 2121', 'Lunes a Sábado 10:00 AM - 8:00 PM', './img/Aranjuez.png');
    
    locationsStmt.finalize();

    // Insertar datos iniciales - Blog Posts
    const blogStmt = db.prepare(`INSERT OR IGNORE INTO blog_posts (title, content, video_url) VALUES (?, ?, ?)`);
    
    blogStmt.run(
        'El Queso Azul',
        `El queso azul es un tipo de queso caracterizado por las vetas de moho azul que le dan su apariencia particular. Este queso puede tener un sabor que va desde suave y cremoso hasta intenso y picante, dependiendo de la variedad y del proceso de maduración.

Por lo general, se madura en ambientes controlados, y su sabor depende del tipo de moho utilizado y del tiempo de envejecimiento. El queso azul es perfecto para maridar con vinos tintos intensos o vinos dulces, y es un ingrediente destacado en muchas recetas gourmet.`,
        './video/quesoAzul.mp4'
    );
    
    blogStmt.finalize();

    console.log('✅ Base de datos inicializada correctamente!');
    console.log('📦 Productos: 9 insertados');
    console.log('📍 Ubicaciones: 3 insertadas');
    console.log('📝 Posts del blog: 1 insertado');
});

db.close((err) => {
    if (err) {
        console.error('Error al cerrar la base de datos:', err.message);
    } else {
        console.log('✅ Conexión a la base de datos cerrada.');
    }
});

