// Main JavaScript for Cheese Boards Website

// ============================================
// FORM HANDLING - CONTACT FORM
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Handle contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('nombre')?.value;
            const email = document.getElementById('email')?.value;
            const message = document.getElementById('mensaje')?.value;
            
            if (!name || !email || !message) {
                alert('Por favor, completa todos los campos');
                return;
            }
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            try {
                const result = await sendContactMessage(name, email, message);
                alert('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.');
                contactForm.reset();
            } catch (error) {
                alert('Error al enviar el mensaje. Por favor, intenta de nuevo.');
                console.error(error);
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // Load locations dynamically if on points of sale page
    if (window.location.pathname.includes('pointsOfSale')) {
        loadLocationsToPage();
    }
    
    // Load blog posts dynamically if on blog page
    if (window.location.pathname.includes('blog')) {
        loadBlogPostsToPage();
    }
    
    // Load products dynamically if on home page
    const isHomePage = window.location.pathname === '/' || 
                      window.location.pathname.endsWith('index.html') || 
                      window.location.pathname.endsWith('/') ||
                      window.location.href.includes('index.html') ||
                      (!window.location.pathname.includes('views/') && !window.location.pathname.includes('contact') && !window.location.pathname.includes('blog') && !window.location.pathname.includes('us') && !window.location.pathname.includes('points'));
    
    if (isHomePage) {
        // Wait a bit for DOM to be fully ready
        setTimeout(() => {
            loadProductsToHome();
        }, 100);
    }
});

// ============================================
// LOAD LOCATIONS
// ============================================

async function loadLocationsToPage() {
    const locationsSection = document.querySelector('.locations-section .container');
    if (!locationsSection) return;
    
    try {
        const locations = await loadLocations();
        const locationsHTML = locations.map((location, index) => {
            const isReverse = index % 2 === 1 ? 'reverse' : '';
            return `
                <div class="location-item ${isReverse}">
                    <div class="location-image" data-aos="fade-${index % 2 === 0 ? 'right' : 'left'}">
                        <img src="${location.image_url}" alt="Tienda ${location.name}">
                    </div>
                    <div class="location-info" data-aos="fade-${index % 2 === 0 ? 'left' : 'right'}">
                        <h2 class="location-title">${location.name}</h2>
                        <div class="location-details">
                            <p><strong>Dirección:</strong> ${location.address}</p>
                            <p><strong>Horarios:</strong> ${location.schedule}</p>
                            ${location.phone ? `<p><strong>Teléfono:</strong> ${location.phone}</p>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        const existingItems = locationsSection.querySelectorAll('.location-item');
        existingItems.forEach(item => item.remove());
        
        locationsSection.insertAdjacentHTML('beforeend', locationsHTML);
        
        // Reinitialize AOS
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    } catch (error) {
        console.error('Error al cargar ubicaciones:', error);
    }
}

// ============================================
// LOAD BLOG POSTS
// ============================================

async function loadBlogPostsToPage() {
    const blogSection = document.querySelector('.blog-section .container');
    if (!blogSection) return;
    
    try {
        const posts = await loadBlogPosts();
        if (posts.length > 0) {
            const post = posts[0]; // Get latest post
            
            const videoWrapper = document.querySelector('.video-wrapper');
            const blogContent = document.querySelector('.blog-content');
            
            if (videoWrapper && post.video_url) {
                videoWrapper.innerHTML = `
                    <video class="video1" src="${post.video_url}" type="video/mp4" controls></video>
                `;
            }
            
            if (blogContent) {
                const blogTitle = blogContent.querySelector('.blog-title');
                const blogText = blogContent.querySelector('.blog-text');
                
                if (blogTitle) {
                    blogTitle.textContent = post.title;
                }
                
                if (blogText) {
                    const paragraphs = post.content.split('\n\n').filter(p => p.trim());
                    blogText.innerHTML = paragraphs.map(p => `<p>${p.trim()}</p>`).join('');
                    
                    // Add read more functionality if content is long
                    if (post.content.length > 300) {
                        const shortContent = post.content.substring(0, 300) + '...';
                        const fullContent = post.content;
                        // Implementation can be added here if needed
                    }
                }
            }
        }
    } catch (error) {
        console.error('Error al cargar posts del blog:', error);
    }
}

// ============================================
// LOAD PRODUCTS TO HOME
// ============================================

async function loadProductsToHome() {
    const galleryGrid = document.querySelector('#products-gallery') || document.querySelector('.gallery-grid');
    if (!galleryGrid) {
        console.error('No se encontró el contenedor de productos');
        // Intentar de nuevo después de un momento
        setTimeout(() => {
            const retryGrid = document.querySelector('#products-gallery') || document.querySelector('.gallery-grid');
            if (retryGrid) {
                console.log('Contenedor encontrado en segundo intento');
                loadProductsToHome();
            }
        }, 500);
        return;
    }
    
    try {
        const products = await loadProductsByCategory('Tablas de Quesos');
        
        if (products && products.length > 0) {
            const productsHTML = products.slice(0, 6).map((product, index) => {
                const animations = ['fade-right', 'zoom-in', 'fade-left'];
                const animation = animations[index % 3];
                const delay = (index + 1) * 100;
                
                return `
                    <div class="gallery-item" data-aos="${animation}" data-aos-delay="${delay}">
                        <a href="./views/product-detail.html?id=${product.id}" class="product-link">
                            <div class="image-wrapper">
                                <img src="${product.image_url}" alt="${product.name}">
                                <div class="image-overlay">
                                    <p class="image-label">${product.name}</p>
                                    ${product.price ? `<p class="image-price">$${product.price.toLocaleString('es-CO')}</p>` : ''}
                                </div>
                            </div>
                        </a>
                    </div>
                `;
            }).join('');
            
            galleryGrid.innerHTML = productsHTML;
            
            // Reinitialize AOS
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        } else {
            // Fallback: mostrar productos estáticos si no hay datos de la API
            loadStaticProducts(galleryGrid);
        }
    } catch (error) {
        // Fallback: mostrar productos estáticos en caso de error
        loadStaticProducts(galleryGrid);
    }
}

// Fallback function para productos estáticos
function loadStaticProducts(galleryGrid) {
    const staticProducts = [
        { id: 1, name: 'Mediterránea', image_url: './img/tablaDeQuesos1.png', price: 85000 },
        { id: 2, name: 'Mística', image_url: './img/tablaDeQuesos2.png', price: 95000 },
        { id: 3, name: 'Marquesa', image_url: './img/tablaDeQuesos3.png', price: 105000 },
        { id: 4, name: 'Tabla Grande', image_url: './img/tablaDeQuesos4.png', price: 150000 },
        { id: 5, name: 'Madeira', image_url: './img/tablaDeQuesos5.jpg', price: 110000 },
        { id: 6, name: 'Amaranto', image_url: './img/tablaDeQuesos6.jpg', price: 120000 }
    ];
    
    const productsHTML = staticProducts.map((product, index) => {
        const animations = ['fade-right', 'zoom-in', 'fade-left'];
        const animation = animations[index % 3];
        const delay = (index + 1) * 100;
        
        return `
            <div class="gallery-item" data-aos="${animation}" data-aos-delay="${delay}">
                <a href="./views/product-detail.html?id=${product.id}" class="product-link">
                    <div class="image-wrapper">
                        <img src="${product.image_url}" alt="${product.name}">
                        <div class="image-overlay">
                            <p class="image-label">${product.name}</p>
                            ${product.price ? `<p class="image-price">$${product.price.toLocaleString('es-CO')}</p>` : ''}
                        </div>
                    </div>
                </a>
            </div>
        `;
    }).join('');
    
    galleryGrid.innerHTML = productsHTML;
    
    // Reinitialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

