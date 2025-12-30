// Product Detail Page JavaScript

// Función para inicializar cuando el DOM esté listo
function initializeProductDetail() {
    loadProductDetail();
    loadRelatedProducts();
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProductDetail);
} else {
    // DOM ya está cargado, ejecutar inmediatamente
    initializeProductDetail();
}

// ============================================
// LOAD PRODUCT DETAIL
// ============================================

async function loadProductDetail() {
    // Get product ID from URL query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        showErrorMessage('No se especificó un producto.');
        return;
    }
    
    // Primero intentar cargar desde la API, pero si falla, usar datos estáticos inmediatamente
    let product = null;
    
    try {
        // Verificar si getProduct está disponible (desde api.js)
        if (typeof getProduct === 'function') {
            product = await getProduct(productId);
        }
    } catch (error) {
        // Error silencioso, se usará fallback automáticamente
    }
    
    // Si no hay producto de la API, usar datos estáticos
    if (!product) {
        product = getStaticProduct(parseInt(productId));
    }
    
    if (!product) {
        showErrorMessage('Producto no encontrado.');
        return;
    }
    
    displayProductDetail(product);
    updateBreadcrumb(product.name);
}

// Función helper para obtener productos estáticos (disponible globalmente)
// Esta función también está en api.js, pero la mantenemos aquí por compatibilidad
function getStaticProduct(id) {
    // Convertir a número si es string
    const productId = typeof id === 'string' ? parseInt(id) : id;
    const staticProducts = {
        1: {
            id: 1,
            name: 'Mediterránea',
            description: 'Tabla de quesos con selección mediterránea',
            detailed_description: 'Una exquisita selección de quesos mediterráneos cuidadosamente curados, que transportan tus sentidos a las costas del sur de Europa. Esta tabla incluye quesos de cabra franceses, manchego español, feta griego y queso de oveja italiano, acompañados de aceitunas kalamata, tomates secos y miel artesanal. Perfecta para una tarde elegante o como entrante gourmet. Cada queso ha sido seleccionado por su calidad premium y su capacidad de complementarse perfectamente.',
            image_url: '../img/tablaDeQuesos1.png',
            category: 'Tablas de Quesos',
            price: 85000
        },
        2: {
            id: 2,
            name: 'Mística',
            description: 'Tabla de quesos con quesos seleccionados',
            detailed_description: 'Una experiencia sensorial única con nuestra selección Mística, que combina quesos de texturas y sabores contrastantes. Esta tabla premium incluye quesos azules intensos, quesos cremosos de triple crema, quesos duros añejados y quesos de leche cruda. Acompañada de nueces caramelizadas, higos frescos, compota de membrillo y galletas artesanales. Ideal para paladares exigentes que buscan descubrir nuevas combinaciones de sabores.',
            image_url: '../img/tablaDeQuesos2.png',
            category: 'Tablas de Quesos',
            price: 95000
        },
        3: {
            id: 3,
            name: 'Marquesa',
            description: 'Tabla gourmet premium',
            detailed_description: 'Nuestra tabla Marquesa es la elección más sofisticada para ocasiones especiales. Presenta una selección exclusiva de quesos artesanales europeos de denominación de origen protegida, incluyendo camembert de Normandía, roquefort francés, gouda añejo holandés y parmesano reggiano italiano. Complementada con prosciutto di Parma, salchichas artesanales, frutos secos seleccionados y panes especiales. Una verdadera obra maestra gastronómica que refleja elegancia y refinamiento en cada bocado.',
            image_url: '../img/tablaDeQuesos3.png',
            category: 'Tablas de Quesos',
            price: 105000
        },
        4: {
            id: 4,
            name: 'Tabla Grande',
            description: 'Tabla familiar para compartir',
            detailed_description: 'La opción perfecta para compartir con familia y amigos. Nuestra Tabla Grande ofrece una generosa variedad de más de 12 tipos de quesos artesanales, desde quesos frescos hasta los más intensos y añejos. Incluye una amplia selección de embutidos premium, frutos secos variados, frutas frescas de temporada, mermeladas artesanales, miel local y una selección de panes y crackers especiales. Ideal para reuniones, celebraciones o simplemente disfrutar de una tarde especial con los seres queridos.',
            image_url: '../img/tablaDeQuesos4.png',
            category: 'Tablas de Quesos',
            price: 150000
        },
        5: {
            id: 5,
            name: 'Madeira',
            description: 'Selección especial de quesos',
            detailed_description: 'Inspirada en la rica tradición quesera de Madeira, esta tabla presenta quesos con personalidad única y sabores marcados. Incluye quesos portugueses tradicionales, quesos de oveja curados, quesos con hierbas aromáticas y quesos ahumados artesanales. Acompañada de castañas portuguesas, dulce de membrillo, aceitunas variadas y vino de oporto para el maridaje perfecto. Una experiencia que combina tradición europea con toques contemporáneos, ideal para quienes aprecian la autenticidad y el sabor intenso.',
            image_url: '../img/tablaDeQuesos5.jpg',
            category: 'Tablas de Quesos',
            price: 110000
        },
        6: {
            id: 6,
            name: 'Amaranto',
            description: 'Tabla premium con quesos artesanales',
            detailed_description: 'Nuestra tabla Amaranto es una celebración de los quesos artesanales más exclusivos. Esta selección premium incluye quesos de producción limitada, quesos de granjas locales seleccionadas, quesos con añejamiento especial y quesos de leche cruda con denominación de origen. Presentada con delicatessen premium como jamón ibérico, salmón ahumado, trufas negras, miel de flores silvestres y frutos secos gourmet. Cada elemento ha sido cuidadosamente elegido para crear una experiencia gastronómica inolvidable, perfecta para ocasiones que requieren lo mejor.',
            image_url: '../img/tablaDeQuesos6.jpg',
            category: 'Tablas de Quesos',
            price: 120000
        }
    };
    
    return staticProducts[productId] || null;
}

function displayProductDetail(product) {
    const productDetailWrapper = document.getElementById('product-detail');
    
    if (!productDetailWrapper) {
        // Intentar buscar de nuevo después de un breve delay
        setTimeout(() => {
            const retryWrapper = document.getElementById('product-detail');
            if (retryWrapper && product) {
                displayProductDetail(product);
            }
        }, 200);
        return;
    }
    
    // Asegurar que image_url use rutas relativas correctas
    let imageUrl = product.image_url || '';
    if (imageUrl) {
        if (!imageUrl.startsWith('http') && !imageUrl.startsWith('../')) {
            if (imageUrl.startsWith('./img/')) {
                imageUrl = '../' + imageUrl.substring(2);
            } else if (imageUrl.startsWith('img/')) {
                imageUrl = '../' + imageUrl;
            } else if (!imageUrl.startsWith('./')) {
                imageUrl = '../' + imageUrl;
            }
        }
    }
    
    const productHTML = `
        <div class="product-detail-content">
            <div class="product-image-section" data-aos="fade-right">
                <div class="product-main-image">
                    <img src="${imageUrl}" alt="${product.name}" id="product-main-img">
                </div>
            </div>
            
            <div class="product-info-section" data-aos="fade-left">
                <div class="product-header">
                    <h1 class="product-title">${product.name}</h1>
                    ${product.category ? `<span class="product-category">${product.category}</span>` : ''}
                </div>
                
                ${product.price ? `
                    <div class="product-price-section">
                        <span class="product-price">$${product.price.toLocaleString('es-CO')}</span>
                    </div>
                ` : ''}
                
                ${product.description ? `
                    <div class="product-short-description">
                        <p>${product.description}</p>
                    </div>
                ` : ''}
                
                ${product.detailed_description ? `
                    <div class="product-detailed-description">
                        <h3>Descripción Detallada</h3>
                        <p>${product.detailed_description}</p>
                    </div>
                ` : product.description ? `
                    <div class="product-detailed-description">
                        <h3>Descripción</h3>
                        <p>${product.description}</p>
                    </div>
                ` : ''}
                
                <div class="product-actions">
                    <a href="./contactUs.html" class="btn-contact">Consultar Disponibilidad</a>
                    <a href="../index.html" class="btn-back">Volver a Productos</a>
                </div>
            </div>
        </div>
    `;
    
    try {
        // Limpiar cualquier contenido previo, incluyendo el mensaje de carga
        productDetailWrapper.innerHTML = productHTML;
        
        // Reinitialize AOS después de un breve delay para asegurar que el DOM se haya actualizado
        setTimeout(() => {
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        }, 100);
    } catch (error) {
        console.error('Error al insertar HTML del producto:', error);
        productDetailWrapper.innerHTML = `
            <div class="error-message">
                <p>Error al mostrar el producto. Por favor, intenta de nuevo.</p>
                <p>Error: ${error.message}</p>
                <a href="../index.html" class="btn-back">Volver al Inicio</a>
            </div>
        `;
    }
}

function updateBreadcrumb(productName) {
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = productName;
    }
}

function showErrorMessage(message) {
    const productDetailWrapper = document.getElementById('product-detail');
    if (productDetailWrapper) {
        productDetailWrapper.innerHTML = `
            <div class="error-message">
                <p>${message}</p>
                <a href="../index.html" class="btn-back">Volver al Inicio</a>
            </div>
        `;
    }
}

// ============================================
// LOAD RELATED PRODUCTS
// ============================================

async function loadRelatedProducts() {
    const relatedProductsContainer = document.getElementById('related-products');
    if (!relatedProductsContainer) return;
    
    // Get current product ID to exclude it from related products
    const urlParams = new URLSearchParams(window.location.search);
    const currentProductId = urlParams.get('id');
    
    let products = [];
    
    // Intentar cargar desde la API
    try {
        if (typeof loadProductsByCategory === 'function') {
            products = await loadProductsByCategory('Tablas de Quesos');
        }
    } catch (error) {
        // Error silencioso, se usará fallback automáticamente
    }
    
    // Si no hay productos de la API, usar datos estáticos
    if (!products || products.length === 0) {
        products = getAllStaticProducts('Tablas de Quesos');
    }
    
    // Filter out current product and limit to 3
    const relatedProducts = products
        .filter(p => p.id != currentProductId)
        .slice(0, 3);
    
    if (relatedProducts.length > 0) {
        const productsHTML = relatedProducts.map((product, index) => {
            const animations = ['fade-right', 'zoom-in', 'fade-left'];
            const animation = animations[index % 3];
            const delay = (index + 1) * 100;
            
            // Asegurar que las rutas de imágenes sean correctas
            let imageUrl = product.image_url || '';
            if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('../')) {
                if (imageUrl.startsWith('./img/')) {
                    imageUrl = '../' + imageUrl.substring(2);
                } else if (imageUrl.startsWith('img/')) {
                    imageUrl = '../' + imageUrl;
                } else if (!imageUrl.startsWith('./')) {
                    imageUrl = '../' + imageUrl;
                }
            }
            
            return `
                <div class="gallery-item" data-aos="${animation}" data-aos-delay="${delay}">
                    <a href="./product-detail.html?id=${product.id}" class="product-link">
                        <div class="image-wrapper">
                            <img src="${imageUrl}" alt="${product.name}">
                            <div class="image-overlay">
                                <p class="image-label">${product.name}</p>
                                ${product.price ? `<p class="image-price">$${product.price.toLocaleString('es-CO')}</p>` : ''}
                            </div>
                        </div>
                    </a>
                </div>
            `;
        }).join('');
        
        relatedProductsContainer.innerHTML = productsHTML;
        
        // Reinitialize AOS
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    } else {
        relatedProductsContainer.innerHTML = '<p>No hay productos relacionados disponibles.</p>';
    }
}

// Función helper para obtener todos los productos estáticos de una categoría
function getAllStaticProducts(category) {
    const allStaticProducts = [
        {
            id: 1,
            name: 'Mediterránea',
            description: 'Tabla de quesos con selección mediterránea',
            detailed_description: 'Una exquisita selección de quesos mediterráneos cuidadosamente curados...',
            image_url: '../img/tablaDeQuesos1.png',
            category: 'Tablas de Quesos',
            price: 85000
        },
        {
            id: 2,
            name: 'Mística',
            description: 'Tabla de quesos con quesos seleccionados',
            detailed_description: 'Una experiencia sensorial única...',
            image_url: '../img/tablaDeQuesos2.png',
            category: 'Tablas de Quesos',
            price: 95000
        },
        {
            id: 3,
            name: 'Marquesa',
            description: 'Tabla gourmet premium',
            detailed_description: 'Nuestra tabla Marquesa es la elección más sofisticada...',
            image_url: '../img/tablaDeQuesos3.png',
            category: 'Tablas de Quesos',
            price: 105000
        },
        {
            id: 4,
            name: 'Tabla Grande',
            description: 'Tabla familiar para compartir',
            detailed_description: 'La opción perfecta para compartir...',
            image_url: '../img/tablaDeQuesos4.png',
            category: 'Tablas de Quesos',
            price: 150000
        },
        {
            id: 5,
            name: 'Madeira',
            description: 'Selección especial de quesos',
            detailed_description: 'Inspirada en la rica tradición quesera...',
            image_url: '../img/tablaDeQuesos5.jpg',
            category: 'Tablas de Quesos',
            price: 110000
        },
        {
            id: 6,
            name: 'Amaranto',
            description: 'Tabla premium con quesos artesanales',
            detailed_description: 'Nuestra tabla Amaranto es una celebración...',
            image_url: '../img/tablaDeQuesos6.jpg',
            category: 'Tablas de Quesos',
            price: 120000
        }
    ];
    
    if (category) {
        return allStaticProducts.filter(p => p.category === category);
    }
    return allStaticProducts;
}

// Make product images clickable on home page
function makeProductsClickable() {
    // This function will be called from main.js after products are loaded
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const imageWrapper = item.querySelector('.image-wrapper');
        if (imageWrapper && !imageWrapper.closest('a')) {
            // Find product name to get ID (we'll need to store product IDs)
            const productLabel = item.querySelector('.image-label');
            if (productLabel) {
                const productName = productLabel.textContent.trim();
                // We'll need to get the product ID from the loaded products
                // For now, we'll use a data attribute approach
            }
        }
    });
}

