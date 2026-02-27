// মোবাইল মেনু টগল
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// মেনু আইটেম ক্লিক করলে মেনু বন্ধ হবে
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// প্রোডাক্ট ডাটা
const products = [
    {
        id: 1,
        name: 'কটন শার্ট',
        category: 'মেনস',
        price: 1200,
        oldPrice: 1500,
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b38?w=500',
        rating: 4.5,
        badge: 'নতুন',
        description: 'প্রিমিয়াম কোয়ালিটি কটন শার্ট'
    },
    {
        id: 2,
        name: 'থ্রি-পিস',
        category: 'উইমেনস',
        price: 2500,
        oldPrice: 3000,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500',
        rating: 5,
        badge: 'বেস্টসেলার',
        description: 'এক্সক্লুসিভ ডিজাইনের থ্রি-পিস'
    },
    {
        id: 3,
        name: 'পাঞ্জাবি',
        category: 'মেনস',
        price: 1800,
        oldPrice: 2200,
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500',
        rating: 4,
        badge: 'স্পেশাল',
        description: 'ঈদের বিশেষ পাঞ্জাবি'
    },
    {
        id: 4,
        name: 'কিডস ড্রেস',
        category: 'কিডস',
        price: 800,
        oldPrice: 1000,
        image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500',
        rating: 4.5,
        badge: 'ছাড়',
        description: 'বাচ্চাদের জন্য আরামদায়ক পোশাক'
    },
    {
        id: 5,
        name: 'শাড়ি',
        category: 'উইমেনস',
        price: 3500,
        oldPrice: 4500,
        image: 'https://images.unsplash.com/photo-1583391733956-3753222db29b?w=500',
        rating: 5,
        badge: 'প্রিমিয়াম',
        description: 'হাতের কাজ করা ট্রেডিশনাল শাড়ি'
    },
    {
        id: 6,
        name: 'জিন্স প্যান্ট',
        category: 'মেনস',
        price: 1500,
        oldPrice: 2000,
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
        rating: 4,
        badge: 'ট্রেন্ডিং',
        description: 'স্টাইলিশ জিন্স প্যান্ট'
    }
];

// প্রোডাক্ট লোড করা
function loadProducts() {
    const productContainer = document.getElementById('productContainer');
    
    products.forEach(product => {
        const productCard = `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="product-badge">${product.badge}</span>
                    <div class="product-actions">
                        <button onclick="addToWishlist(${product.id})" title="পছন্দের তালিকা">
                            <i class="far fa-heart"></i>
                        </button>
                        <button onclick="quickView(${product.id})" title="দ্রুত দেখুন">
                            <i class="far fa-eye"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-price">
                        <span class="current-price">৳${product.price}</span>
                        <span class="old-price">৳${product.oldPrice}</span>
                    </div>
                    <div class="product-rating">
                        ${getRatingStars(product.rating)}
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> কার্টে যোগ করুন
                    </button>
                </div>
            </div>
        `;
        productContainer.innerHTML += productCard;
    });
}

// রেটিং স্টার জেনারেট করা
function getRatingStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// কার্ট ফাংশনালিটি
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    showNotification(`${product.name} কার্টে যোগ করা হয়েছে`);
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    showNotification(`${product.name} পছন্দের তালিকায় যোগ করা হয়েছে`);
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    // কুইক ভিউ মডাল দেখানো যেতে পারে
    alert(`পণ্যের বিবরণ:\n${product.name}\nমূল্য: ৳${product.price}\n${product.description}`);
}

// নোটিফিকেশন দেখানো
function showNotification(message) {
    // একটি নোটিফিকেশন ডিভ তৈরি করা
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // স্টাইল যোগ করা
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        display: flex;
        align-items: center;
        gap: 1rem;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // ৩ সেকেন্ড পর নোটিফিকেশন সরিয়ে ফেলা
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// কন্টাক্ট ফর্ম সাবমিট
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // এখানে ফর্ম ডাটা সার্ভারে পাঠানো যেতে পারে
    console.log('ফর্ম ডাটা:', { name, email, phone, message });
    
    showNotification('আপনার বার্তা পাঠানো হয়েছে। ধন্যবাদ!');
    this.reset();
});

// নিউজলেটার সাবস্ক্রাইব
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    showNotification('নিউজলেটারে সাবস্ক্রাইব করার জন্য ধন্যবাদ!');
    this.reset();
});

// স্ক্রল ইফেক্ট
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255,255,255,0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'white';
        header.style.backdropFilter = 'none';
    }
});

// স্মুথ স্ক্রলিং
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });