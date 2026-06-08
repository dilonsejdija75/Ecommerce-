let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = 0;

const products = [
    { name: 'Premium Suit', price: '£350.00', page: 'men.html' },
    { name: 'Jumper', price: '£120.00', page: 'men.html' },
    { name: 'Oxford Shirt', price: '£69.00', page: 'men.html' },
    { name: 'Casual T-Shirt', price: '£35.00', page: 'men.html' },
    { name: 'Polo Shirt', price: '£50.00', page: 'men.html' },
    { name: 'Luxury Pants', price: '£65.00', page: 'men.html' },
    { name: 'Bomber Jacket', price: '£85.00', page: 'men.html' },
    { name: 'Trench Coat', price: '£230.00', page: 'men.html' },
    { name: 'Silk Evening Dress', price: '£145.00', page: 'women.html' },
    { name: 'Cashmere Sweater', price: '£110.00', page: 'women.html' },
    { name: 'Tailored Blazer', price: '£175.00', page: 'women.html' },
    { name: 'Luxury Coat', price: '£250.00', page: 'women.html' },
    { name: 'Floral Maxi Dress', price: '£125.00', page: 'women.html' },
    { name: 'Designer Jeans', price: '£160.00', page: 'women.html' },
    { name: 'Wool Coat', price: '£265.00', page: 'women.html' },
    { name: 'Satin Blouse', price: '£75.00', page: 'women.html' },
    { name: 'Leather Watch', price: '£230.00', page: 'accessories.html' },
    { name: 'Designer Sunglasses', price: '£145.00', page: 'accessories.html' },
    { name: 'Leather Wallet', price: '£60.00', page: 'accessories.html' },
    { name: 'Leather Belt', price: '£65.00', page: 'accessories.html' },
    { name: 'Designer Bag', price: '£325.00', page: 'accessories.html' },
    { name: 'Luxury Watch', price: '£50.00', page: 'accessories.html' },
    { name: 'Fedora Hat', price: '£75.00', page: 'accessories.html' },
    { name: 'Leather Gloves', price: '£85.00', page: 'accessories.html' }
];

// Initialize default account
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([
        { name: 'Test User', email: 'test@luxe.com', password: 'password' }
    ]));
}

document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const userIcon = document.querySelector('.fa-user');
    
    if (currentUser && userIcon && userIcon.parentElement) {
        const userName = document.createElement('span');
        userName.textContent = currentUser.name;
        userName.style.marginLeft = '0.5rem';
        userName.style.fontSize = '0.9rem';
        
        const link = userIcon.closest('a');
        if (link) {
            link.href = 'profile.html';
            link.appendChild(userName);
        } else {
            userIcon.parentElement.appendChild(userName);
        }
    }
    
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    const cartCountElement = document.querySelector('.cart-count');
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCart = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    
    function updateCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        if (cartCountElement) cartCountElement.textContent = cart.length;
        
        if (!cartItemsContainer) return;
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            document.getElementById('cart-subtotal').textContent = '£0.00';
            document.getElementById('cart-tax').textContent = '£0.00';
            document.getElementById('cart-total').textContent = '£0.00';
            return;
        }
        
        cartItemsContainer.innerHTML = '';
        let subtotal = 0;
        
        cart.forEach((item, index) => {
            const price = parseFloat(item.price.replace('£', ''));
            subtotal += price;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image" style="background-image: url('${item.image || 'https://via.placeholder.com/80'}');"></div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    ${item.size ? `<p class="cart-size">Size: ${item.size}</p>` : ''}
                    <p>${item.price}</p>
                </div>
                <i class="fas fa-trash cart-item-remove" data-index="${index}"></i>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        const tax = subtotal * 0.2;
        const total = subtotal + tax;
        
        document.getElementById('cart-subtotal').textContent = '£' + subtotal.toFixed(2);
        document.getElementById('cart-tax').textContent = '£' + tax.toFixed(2);
        document.getElementById('cart-total').textContent = '£' + total.toFixed(2);
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                cart.splice(index, 1);
                updateCart();
            });
        });
    }
    
    updateCart();
    
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            if (cartSidebar) cartSidebar.classList.add('active');
            if (cartOverlay) cartOverlay.classList.add('active');
        });
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', function() {
            if (cartSidebar) cartSidebar.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
        });
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }
    
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
    
    if (addToCartButtons && cartCountElement) {
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const productName = productCard.querySelector('h3').textContent;
                const priceElement = productCard.querySelector('.price');
                let productPrice = priceElement.textContent.trim();
                if (priceElement.querySelector('.old-price')) {
                    productPrice = productPrice.split(' ').pop();
                }
                const productImage = productCard.querySelector('.product-image');
                const imageUrl = productImage ? productImage.style.backgroundImage.slice(5, -2) : '';
                
                const sizeSelector = productCard.querySelector('.size-selector');
                let size = '';
                if (sizeSelector) {
                    const selectedSize = sizeSelector.querySelector('.size-btn.selected');
                    if (!selectedSize) {
                        alert('Please select a size');
                        return;
                    }
                    size = selectedSize.getAttribute('data-size');
                }
                
                cart.push({ name: productName, price: productPrice, image: imageUrl, size: size });
                updateCart();
                
                this.textContent = 'Added!';
                this.style.background = '#d4af37';
                
                setTimeout(() => {
                    this.textContent = 'Add to Cart';
                    this.style.background = '';
                }, 1500);
            });
        });
    }
    
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.size-selector').querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    const searchIcon = document.getElementById('search-icon');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearch = document.getElementById('close-search');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    if (searchIcon && searchOverlay) {
        searchIcon.addEventListener('click', function() {
            searchOverlay.classList.add('active');
            if (searchInput) searchInput.focus();
        });
    }
    
    if (closeSearch && searchOverlay) {
        closeSearch.addEventListener('click', function() {
            searchOverlay.classList.remove('active');
            if (searchInput) searchInput.value = '';
            if (searchResults) searchResults.innerHTML = '';
        });
    }
    
    if (searchOverlay) {
        searchOverlay.addEventListener('click', function(e) {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
                if (searchInput) searchInput.value = '';
                if (searchResults) searchResults.innerHTML = '';
            }
        });
    }
    
    if (searchInput && searchResults) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            searchResults.innerHTML = '';
            
            if (query.length > 0) {
                const filtered = products.filter(product => 
                    product.name.toLowerCase().includes(query)
                );
                
                if (filtered.length > 0) {
                    filtered.forEach(product => {
                        const item = document.createElement('a');
                        item.className = 'search-result-item';
                        item.href = product.page;
                        item.innerHTML = `
                            <div class="search-result-info">
                                <h4>${product.name}</h4>
                                <p>${product.price}</p>
                            </div>
                        `;
                        searchResults.appendChild(item);
                    });
                } else {
                    searchResults.innerHTML = '<p style="color: var(--light); padding: 1rem;">No products found</p>';
                }
            }
        });
    }
    
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalIcon = document.querySelector('.modal-icon');
    const modalClose = document.getElementById('modal-close');
    
    function showModal(title, message, isError = false) {
        if (modalOverlay && modalTitle && modalMessage && modalIcon) {
            modalTitle.textContent = title;
            modalMessage.textContent = message;
            modalIcon.className = isError ? 'fas fa-exclamation-circle modal-icon error' : 'fas fa-check-circle modal-icon';
            modalOverlay.classList.add('active');
        } else {
            alert(title + ': ' + message);
        }
    }
    
    if (modalClose && modalOverlay) {
        modalClose.addEventListener('click', function() {
            modalOverlay.classList.remove('active');
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelectorAll('input[type="email"]')[0].value;
            const password = this.querySelectorAll('input[type="password"]')[0].value;
            const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
            
            if (password !== confirmPassword) {
                showModal('Error', 'Passwords do not match!', true);
                return;
            }
            
            let users = JSON.parse(localStorage.getItem('users')) || [];
            
            if (users.find(u => u.email === email)) {
                showModal('Error', 'Email already registered!', true);
                return;
            }
            
            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));
            
            showModal('Success', 'Account created! Please log in.');
            setTimeout(() => {
                registerForm.reset();
                if (modalOverlay) modalOverlay.classList.remove('active');
            }, 2000);
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            let users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user));
                showModal('Success', 'Login successful!');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showModal('Error', 'Invalid email or password!', true);
            }
        });
    }
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showModal('Success', 'Thank you for your message! We will get back to you soon.');
            setTimeout(() => {
                contactForm.reset();
                if (modalOverlay) modalOverlay.classList.remove('active');
            }, 2000);
        });
    }
    
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutItems = document.getElementById('checkout-items');
    if (checkoutItems) {
        let subtotal = 0;
        cart.forEach(item => {
            const price = parseFloat(item.price.replace('£', ''));
            subtotal += price;
            checkoutItems.innerHTML += `
                <div class="checkout-item">
                    <span>${item.name}${item.size ? ' - Size: ' + item.size : ''}</span>
                    <span>${item.price}</span>
                </div>
            `;
        });
        const tax = subtotal * 0.2;
        const total = subtotal + tax;
        document.getElementById('checkout-subtotal').textContent = '£' + subtotal.toFixed(2);
        document.getElementById('checkout-tax').textContent = '£' + tax.toFixed(2);
        document.getElementById('checkout-total').textContent = '£' + total.toFixed(2);
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
            const paymentNames = { card: 'Credit/Debit Card', paypal: 'PayPal', apple: 'Apple Pay', google: 'Google Pay' };
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            showModal('Order Placed!', 'Your order has been successfully placed via ' + paymentNames[paymentMethod] + '. Thank you for shopping with LUXE!');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2500);
        });
    }
    
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');
    if (paymentRadios.length > 0 && cardDetails) {
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'card') {
                    cardDetails.style.display = 'block';
                    cardDetails.querySelectorAll('input').forEach(input => input.required = true);
                } else {
                    cardDetails.style.display = 'none';
                    cardDetails.querySelectorAll('input').forEach(input => input.required = false);
                }
            });
        });
    }
    
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileMenuIcon && navMenu) {
        mobileMenuIcon.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
});
