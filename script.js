document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DATOS FINALÍSIMA CON URLs DE IMÁGENES 100% VERIFICADAS DE UNSPLASH/PEXELS ---
    const productsDB = [
        // Hamburguesas
        { id: 1, name: 'Hamburguesa Clásica', category: 'Hamburguesas', price: 12.00, imageUrl: './images/burger_clasica.avif' },
        { id: 2, name: 'Hamburguesa Royal (Huevo y Queso)', category: 'Hamburguesas', price: 15.00, imageUrl: './images/burger_cheese.jpg' },
        { id: 3, name: 'Hamburguesa a lo Pobre', category: 'Hamburguesas', price: 18.50, imageUrl: './images/burger_pobre.webp' },
        { id: 4, name: 'Hamburguesa Doble Carne', category: 'Hamburguesas', price: 19.00, imageUrl: './images/burger_doble_carne.avif' },
        { id: 5, name: 'Hamburguesa de Pollo Crispy', category: 'Hamburguesas', price: 16.00, imageUrl: './images/burger_pollo_crispy.webp' },

        // Sánguches
        { id: 6, name: 'Sánguche de Lomo Saltado', category: 'Sánguches', price: 20.00, imageUrl: './images/sanguche_lomo.jpg' },
        { id: 7, name: 'Sánguche de Pollo a la Brasa', category: 'Sánguches', price: 15.00, imageUrl: './images/sanguche_pollo.jpg' },
        { id: 8, name: 'Choripán Clásico', category: 'Sánguches', price: 13.00, imageUrl: './images/choripan.jpg' },
        { id: 9, name: 'Butifarra con Zarza Criolla', category: 'Sánguches', price: 12.00, imageUrl: './images/butifarra_.jpg' },

        // Papas y Más
        { id: 10, name: 'Salchipapa Clásica', category: 'Papas y Más', price: 14.00, imageUrl: './images/salchipapa_clasica.jpg' },
        { id: 11, name: 'Salchipollo', category: 'Papas y Más', price: 16.00, imageUrl: './images/salchipollo.webp' },
        { id: 12, name: 'Papas Fritas con Cheddar y Tocino', category: 'Papas y Más', price: 18.00, imageUrl: './images/salchiqueso.jpg' },
        { id: 13, name: 'Alitas BBQ x6', category: 'Papas y Más', price: 20.00, imageUrl: './images/alitas.jpg' },
        { id: 14, name: 'Alitas Picantes x6', category: 'Papas y Más', price: 20.00, imageUrl: './images/alitas_picantes.jpg' },
        { id: 15, name: 'Tequeños de Queso x6', category: 'Papas y Más', price: 15.00, imageUrl: './images/tequeños.jpg' },


        // Brochetas y Parrilla
        { id: 17, name: 'Anticuchos de Corazón ', category: 'Brochetas y Parrilla', price: 18.00, imageUrl: './images/antichucho.jpg' },
        { id: 18, name: 'Brocheta de Pollo', category: 'Brochetas y Parrilla', price: 16.00, imageUrl: './images/anticucho.jpg' },
        { id: 19, name: 'Mollejitas a la Parrilla', category: 'Brochetas y Parrilla', price: 17.00, imageUrl: './images/mollejas.jpg' },
        { id: 22, name: 'Hot Dog Clásico', category: 'Brochetas y Parrilla', price: 8.00, imageUrl: './images/butifarra_.jpg' },

        // Bebidas
        { id: 23, name: 'Inca Kola 500ml', category: 'Bebidas', price: 5.00, imageUrl: './images/INKACOLA-300.png' },
        { id: 24, name: 'Coca-Cola 500ml', category: 'Bebidas', price: 5.00, imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=1964&auto=format&fit=crop' },
        { id: 25, name: 'Chicha Morada (Vaso)', category: 'Bebidas', price: 7.00, imageUrl: './images/chicha-morada.webp' },
        { id: 26, name: 'Jugo de Maracuyá (Vaso)', category: 'Bebidas', price: 7.00, imageUrl: './images/jugo-de-maracuya-1.jpg' },
        { id: 27, name: 'Cebada (Vaso)', category: 'Bebidas', price: 6.00, imageUrl: './images/vaso_cebada.jpg' },
        
        
        
    ];

    let cart = [];
    const productGrid = document.getElementById('product-grid');
    const categoryFilters = document.querySelector('.category-filters');
    const cartButton = document.getElementById('cart-button');
    const cartModal = document.getElementById('cart-modal');
    const closeModalButton = document.getElementById('close-modal-button');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCounter = document.getElementById('cart-counter');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const whatsappButton = document.getElementById('whatsapp-button');

    function createCategoryFilters() {
        const categories = ['Todos', ...new Set(productsDB.map(p => p.category))];
        categoryFilters.innerHTML = '';
        categories.forEach(category => {
            const button = document.createElement('button');
            button.className = 'filter-btn';
            button.dataset.category = category;
            button.textContent = category;
            if (category === 'Todos') {
                button.classList.add('active');
            }
            categoryFilters.appendChild(button);
        });

        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', () => {
                document.querySelector('.filter-btn.active').classList.remove('active');
                button.classList.add('active');
                const category = button.dataset.category;
                const filteredProducts = category === 'Todos'
                    ? productsDB
                    : productsDB.filter(p => p.category === category);
                displayProducts(filteredProducts);
            });
        });
    }

    function displayProducts(products) {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = `
                <div class="product-card">
                    <img src="${product.imageUrl}" alt="${product.name}" loading="lazy">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>S/ ${product.price.toFixed(2)}</p>
                        <button class="add-to-cart-btn" data-id="${product.id}">
                            <i class="fa-solid fa-plus"></i> Agregar
                        </button>
                    </div>
                </div>`;
            productGrid.innerHTML += productCard;
        });
    }

    function addToCart(productId) {
        const product = productsDB.find(p => p.id === productId);
        const productInCart = cart.find(p => p.id === productId);
        if (productInCart) {
            productInCart.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
    }

    function updateCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let totalItems = 0;
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="cart-empty-message"><i class="fa-solid fa-face-sad-tear fa-2x"></i><p>Tu carrito está vacío</p></div>';
        } else {
            cart.forEach(product => {
                const cartItem = `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <span class="item-name">${product.name}</span>
                            <div class="quantity-controls">
                                <button class="quantity-btn decrease-quantity" data-id="${product.id}">-</button>
                                <span>${product.quantity}</span>
                                <button class="quantity-btn increase-quantity" data-id="${product.id}">+</button>
                            </div>
                        </div>
                        <span class="item-price">S/ ${(product.price * product.quantity).toFixed(2)}</span>
                        <button class="remove-item-btn" data-id="${product.id}"><i class="fa-solid fa-trash-can"></i></button>
                    </div>`;
                cartItemsContainer.innerHTML += cartItem;
                total += product.price * product.quantity;
                totalItems += product.quantity;
            });
        }
        cartTotalPrice.textContent = `S/ ${total.toFixed(2)}`;
        cartCounter.textContent = totalItems;
        cartCounter.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    function handleCartQuantity(productId, action) {
        const productInCart = cart.find(p => p.id === productId);
        if (!productInCart) return;
        if (action === 'increase') {
            productInCart.quantity++;
        } else if (action === 'decrease') {
            productInCart.quantity--;
            if (productInCart.quantity === 0) {
                cart = cart.filter(p => p.id !== productId);
            }
        }
        updateCart();
    }

    function sendWhatsAppMessage() {
        if (cart.length === 0) { return; }
        const phoneNumber = '+51904032964';
        let message = 'Hola *Grill Master*, quiero hacer el siguiente pedido:\n\n';
        let total = 0;
        cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            message += `• ${item.name} x${item.quantity} - *S/ ${subtotal.toFixed(2)}*\n`;
            total += subtotal;
        });
        message += `\n*Total a pagar: S/ ${total.toFixed(2)}*\n\n`;
        message += '¡Esta es mi dirección: ';
        const encodedMessage = encodeURIComponent(message);
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappURL, '_blank');
    }

    productGrid.addEventListener('click', e => {
        if (e.target.closest('.add-to-cart-btn')) {
            const productId = parseInt(e.target.closest('.add-to-cart-btn').dataset.id, 10);
            addToCart(productId);
        }
    });

    cartItemsContainer.addEventListener('click', e => {
        const target = e.target.closest('button');
        if (!target) return;
        const productId = parseInt(target.dataset.id, 10);
        if (target.classList.contains('increase-quantity')) {
            handleCartQuantity(productId, 'increase');
        } else if (target.classList.contains('decrease-quantity')) {
            handleCartQuantity(productId, 'decrease');
        } else if (target.classList.contains('remove-item-btn')) {
            cart = cart.filter(p => p.id !== productId);
            updateCart();
        }
    });

    cartButton.addEventListener('click', () => cartModal.style.display = 'flex');
    closeModalButton.addEventListener('click', () => cartModal.style.display = 'none');
    window.addEventListener('click', e => { if (e.target === cartModal) cartModal.style.display = 'none'; });
    whatsappButton.addEventListener('click', sendWhatsAppMessage);

    createCategoryFilters();
    displayProducts(productsDB);
    updateCart();
});