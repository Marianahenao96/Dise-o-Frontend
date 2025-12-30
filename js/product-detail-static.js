// Product Detail Page - Static Version
// Solo muestra contenido estático basado en el ID del producto

// Product data (static) - definido fuera de la función para mejor rendimiento
const products = {
    '1': {
        name: 'Mediterránea',
        description: 'Tabla de quesos con selección mediterránea',
        detailed_description: 'Una exquisita selección de quesos mediterráneos cuidadosamente curados, que transportan tus sentidos a las costas del sur de Europa. Esta tabla incluye quesos de cabra franceses, manchego español, feta griego y queso de oveja italiano, acompañados de aceitunas kalamata, tomates secos y miel artesanal. Perfecta para una tarde elegante o como entrante gourmet. Cada queso ha sido seleccionado por su calidad premium y su capacidad de complementarse perfectamente.',
        image_url: '../img/tablaDeQuesos1.png',
        category: 'Tablas de Quesos',
        price: 85000
    },
    '2': {
        name: 'Mística',
        description: 'Tabla de quesos con quesos seleccionados',
        detailed_description: 'Una experiencia sensorial única con nuestra selección Mística, que combina quesos de texturas y sabores contrastantes. Esta tabla premium incluye quesos azules intensos, quesos cremosos de triple crema, quesos duros añejados y quesos de leche cruda. Acompañada de nueces caramelizadas, higos frescos, compota de membrillo y galletas artesanales. Ideal para paladares exigentes que buscan descubrir nuevas combinaciones de sabores.',
        image_url: '../img/tablaDeQuesos2.png',
        category: 'Tablas de Quesos',
        price: 95000
    },
    '3': {
        name: 'Marquesa',
        description: 'Tabla gourmet premium',
        detailed_description: 'Nuestra tabla Marquesa es la elección más sofisticada para ocasiones especiales. Presenta una selección exclusiva de quesos artesanales europeos de denominación de origen protegida, incluyendo camembert de Normandía, roquefort francés, gouda añejo holandés y parmesano reggiano italiano. Complementada con prosciutto di Parma, salchichas artesanales, frutos secos seleccionados y panes especiales. Una verdadera obra maestra gastronómica que refleja elegancia y refinamiento en cada bocado.',
        image_url: '../img/tablaDeQuesos3.png',
        category: 'Tablas de Quesos',
        price: 105000
    },
    '4': {
        name: 'Tabla Grande',
        description: 'Tabla familiar para compartir',
        detailed_description: 'La opción perfecta para compartir con familia y amigos. Nuestra Tabla Grande ofrece una generosa variedad de más de 12 tipos de quesos artesanales, desde quesos frescos hasta los más intensos y añejos. Incluye una amplia selección de embutidos premium, frutos secos variados, frutas frescas de temporada, mermeladas artesanales, miel local y una selección de panes y crackers especiales. Ideal para reuniones, celebraciones o simplemente disfrutar de una tarde especial con los seres queridos.',
        image_url: '../img/tablaDeQuesos4.png',
        category: 'Tablas de Quesos',
        price: 150000
    },
    '5': {
        name: 'Madeira',
        description: 'Selección especial de quesos',
        detailed_description: 'Inspirada en la rica tradición quesera de Madeira, esta tabla presenta quesos con personalidad única y sabores marcados. Incluye quesos portugueses tradicionales, quesos de oveja curados, quesos con hierbas aromáticas y quesos ahumados artesanales. Acompañada de castañas portuguesas, dulce de membrillo, aceitunas variadas y vino de oporto para el maridaje perfecto. Una experiencia que combina tradición europea con toques contemporáneos, ideal para quienes aprecian la autenticidad y el sabor intenso.',
        image_url: '../img/tablaDeQuesos5.jpg',
        category: 'Tablas de Quesos',
        price: 110000
    },
    '6': {
        name: 'Amaranto',
        description: 'Tabla premium con quesos artesanales',
        detailed_description: 'Nuestra tabla Amaranto es una celebración de los quesos artesanales más exclusivos. Esta selección premium incluye quesos de producción limitada, quesos de granjas locales seleccionadas, quesos con añejamiento especial y quesos de leche cruda con denominación de origen. Presentada con delicatessen premium como jamón ibérico, salmón ahumado, trufas negras, miel de flores silvestres y frutos secos gourmet. Cada elemento ha sido cuidadosamente elegido para crear una experiencia gastronómica inolvidable, perfecta para ocasiones que requieren lo mejor.',
        image_url: '../img/tablaDeQuesos6.jpg',
        category: 'Tablas de Quesos',
        price: 120000
    }
};

function loadProductDetailStatic() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    // Buscar el contenedor
    const productDetailWrapper = document.getElementById('product-detail');
    
    if (!productDetailWrapper) {
        // Intentar después de un breve delay si el elemento no existe todavía
        setTimeout(loadProductDetailStatic, 100);
        return;
    }
    
    if (!productId) {
        productDetailWrapper.innerHTML = `
            <div class="error-message">
                <p>No se especificó un producto.</p>
                <a href="../index.html" class="btn-back">Volver al Inicio</a>
            </div>
        `;
        return;
    }
    
    const product = products[productId];
    
    if (!product) {
        productDetailWrapper.innerHTML = `
            <div class="error-message">
                <p>Producto no encontrado. ID: ${productId}</p>
                <a href="../index.html" class="btn-back">Volver al Inicio</a>
            </div>
        `;
        return;
    }
    
    // Construir el HTML del producto
    const productHTML = `
        <div class="product-detail-content">
            <div class="product-image-section" data-aos="fade-right">
                <div class="product-main-image">
                    <img src="${product.image_url}" alt="${product.name}">
                </div>
            </div>
            
            <div class="product-info-section" data-aos="fade-left">
                <div class="product-header">
                    <h1 class="product-title">${product.name}</h1>
                    <span class="product-category">${product.category}</span>
                </div>
                
                <div class="product-price-section">
                    <span class="product-price">$${product.price.toLocaleString('es-CO')}</span>
                </div>
                
                <div class="product-short-description">
                    <p>${product.description}</p>
                </div>
                
                <div class="product-detailed-description">
                    <h3>Descripción Detallada</h3>
                    <p>${product.detailed_description}</p>
                </div>
                
                <div class="product-actions">
                    <a href="./contactUs.html" class="btn-contact">Consultar Disponibilidad</a>
                    <a href="../index.html" class="btn-back">Volver a Productos</a>
                </div>
            </div>
        </div>
    `;
    
    // Insertar el HTML del producto
    productDetailWrapper.innerHTML = productHTML;
    
    // Update breadcrumb
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = product.name;
    }
    
    // Reinitialize AOS después de un breve delay
    setTimeout(() => {
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 100);
}

// Ejecutar cuando el DOM esté completamente cargado
(function() {
    function init() {
        loadProductDetailStatic();
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM ya está cargado, ejecutar después de un pequeño delay
        setTimeout(init, 100);
    }
})();
