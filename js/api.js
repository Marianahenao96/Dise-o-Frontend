// API Configuration
const API_BASE_URL = window.location.origin + '/api';

// ============================================
// PRODUCTOS
// ============================================

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const data = await response.json();
        return data.products;
    } catch (error) {
        console.error('Error al cargar productos:', error);
        return [];
    }
}

async function loadProductsByCategory(category) {
    try {
        // Crear un AbortController para timeout manual (más compatible)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        
        const response = await fetch(`${API_BASE_URL}/products/category/${encodeURIComponent(category)}`, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            // Si es 404, es esperado cuando no hay servidor, retornar array vacío silenciosamente
            if (response.status === 404) {
                return [];
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.products || [];
    } catch (error) {
        // Solo mostrar error si no es un error esperado (sin servidor, timeout, o red)
        if (error.name !== 'AbortError' && 
            error.name !== 'TypeError' && 
            !error.message.includes('Failed to fetch') &&
            !error.message.includes('NetworkError')) {
            // Solo errores inesperados
        }
        // Retornar array vacío silenciosamente para que use fallback
        return [];
    }
}

async function getProduct(id) {
    try {
        // Crear un AbortController para timeout manual (más compatible)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            if (response.status === 404) {
                // API no disponible o producto no encontrado, usar datos estáticos silenciosamente
                return getStaticProduct(parseInt(id));
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.product || getStaticProduct(parseInt(id));
    } catch (error) {
        // Fallback a datos estáticos - convertir id a número
        // No mostrar errores si es un error esperado (sin servidor, timeout, o red)
        const productId = parseInt(id);
        return getStaticProduct(productId);
    }
}

// Función para obtener productos estáticos como fallback
function getStaticProduct(id) {
    // Convertir a número si es string
    const productId = typeof id === 'string' ? parseInt(id) : id;
    
    const staticProducts = {
        1: {
            id: 1,
            name: 'Mediterránea',
            description: 'Tabla de quesos con selección mediterránea',
            detailed_description: 'Una exquisita selección de quesos mediterráneos cuidadosamente curados, que transportan tus sentidos a las costas del sur de Europa. Esta tabla incluye quesos de cabra franceses, manchego español, feta griego y queso de oveja italiano, acompañados de aceitunas kalamata, tomates secos y miel artesanal. Perfecta para una tarde elegante o como entrante gourmet. Cada queso ha sido seleccionado por su calidad premium y su capacidad de complementarse perfectamente.',
            image_url: './img/tablaDeQuesos1.png',
            category: 'Tablas de Quesos',
            price: 85000
        },
        2: {
            id: 2,
            name: 'Mística',
            description: 'Tabla de quesos con quesos seleccionados',
            detailed_description: 'Una experiencia sensorial única con nuestra selección Mística, que combina quesos de texturas y sabores contrastantes. Esta tabla premium incluye quesos azules intensos, quesos cremosos de triple crema, quesos duros añejados y quesos de leche cruda. Acompañada de nueces caramelizadas, higos frescos, compota de membrillo y galletas artesanales. Ideal para paladares exigentes que buscan descubrir nuevas combinaciones de sabores.',
            image_url: './img/tablaDeQuesos2.png',
            category: 'Tablas de Quesos',
            price: 95000
        },
        3: {
            id: 3,
            name: 'Marquesa',
            description: 'Tabla gourmet premium',
            detailed_description: 'Nuestra tabla Marquesa es la elección más sofisticada para ocasiones especiales. Presenta una selección exclusiva de quesos artesanales europeos de denominación de origen protegida, incluyendo camembert de Normandía, roquefort francés, gouda añejo holandés y parmesano reggiano italiano. Complementada con prosciutto di Parma, salchichas artesanales, frutos secos seleccionados y panes especiales. Una verdadera obra maestra gastronómica que refleja elegancia y refinamiento en cada bocado.',
            image_url: './img/tablaDeQuesos3.png',
            category: 'Tablas de Quesos',
            price: 105000
        },
        4: {
            id: 4,
            name: 'Tabla Grande',
            description: 'Tabla familiar para compartir',
            detailed_description: 'La opción perfecta para compartir con familia y amigos. Nuestra Tabla Grande ofrece una generosa variedad de más de 12 tipos de quesos artesanales, desde quesos frescos hasta los más intensos y añejos. Incluye una amplia selección de embutidos premium, frutos secos variados, frutas frescas de temporada, mermeladas artesanales, miel local y una selección de panes y crackers especiales. Ideal para reuniones, celebraciones o simplemente disfrutar de una tarde especial con los seres queridos.',
            image_url: './img/tablaDeQuesos4.png',
            category: 'Tablas de Quesos',
            price: 150000
        },
        5: {
            id: 5,
            name: 'Madeira',
            description: 'Selección especial de quesos',
            detailed_description: 'Inspirada en la rica tradición quesera de Madeira, esta tabla presenta quesos con personalidad única y sabores marcados. Incluye quesos portugueses tradicionales, quesos de oveja curados, quesos con hierbas aromáticas y quesos ahumados artesanales. Acompañada de castañas portuguesas, dulce de membrillo, aceitunas variadas y vino de oporto para el maridaje perfecto. Una experiencia que combina tradición europea con toques contemporáneos, ideal para quienes aprecian la autenticidad y el sabor intenso.',
            image_url: './img/tablaDeQuesos5.jpg',
            category: 'Tablas de Quesos',
            price: 110000
        },
        6: {
            id: 6,
            name: 'Amaranto',
            description: 'Tabla premium con quesos artesanales',
            detailed_description: 'Nuestra tabla Amaranto es una celebración de los quesos artesanales más exclusivos. Esta selección premium incluye quesos de producción limitada, quesos de granjas locales seleccionadas, quesos con añejamiento especial y quesos de leche cruda con denominación de origen. Presentada con delicatessen premium como jamón ibérico, salmón ahumado, trufas negras, miel de flores silvestres y frutos secos gourmet. Cada elemento ha sido cuidadosamente elegido para crear una experiencia gastronómica inolvidable, perfecta para ocasiones que requieren lo mejor.',
            image_url: './img/tablaDeQuesos6.jpg',
            category: 'Tablas de Quesos',
            price: 120000
        }
    };
    
    return staticProducts[productId] || null;
}

// ============================================
// CONTACTO
// ============================================

async function sendContactMessage(name, email, message) {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, message })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error al enviar mensaje:', error);
        throw error;
    }
}

// ============================================
// UBICACIONES
// ============================================

async function loadLocations() {
    try {
        const response = await fetch(`${API_BASE_URL}/locations`);
        const data = await response.json();
        return data.locations;
    } catch (error) {
        console.error('Error al cargar ubicaciones:', error);
        return [];
    }
}

async function getLocation(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/locations/${id}`);
        const data = await response.json();
        return data.location;
    } catch (error) {
        console.error('Error al cargar ubicación:', error);
        return null;
    }
}

// ============================================
// BLOG
// ============================================

async function loadBlogPosts() {
    try {
        const response = await fetch(`${API_BASE_URL}/blog`);
        const data = await response.json();
        return data.posts;
    } catch (error) {
        console.error('Error al cargar posts del blog:', error);
        return [];
    }
}

async function getBlogPost(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/blog/${id}`);
        const data = await response.json();
        return data.post;
    } catch (error) {
        console.error('Error al cargar post:', error);
        return null;
    }
}

