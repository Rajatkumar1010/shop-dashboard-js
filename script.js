// ==========================================
// 1. Navigation Functions (Dashboard vs Shop)
// ==========================================
function openShop() {
    document.getElementById('main-dashboard').style.display = 'none';
    document.getElementById('shop-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Trigger animations for products when opened
    animateProducts();
}

function goHome() {
    document.getElementById('main-dashboard').style.display = 'block';
    document.getElementById('shop-section').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 2. Category Filter Logic
// ==========================================
function filterProducts(category, clickedButton) {
    // Remove active styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active-filter');
    });
    
    if (clickedButton) {
        clickedButton.classList.add('active-filter');
    }

    const products = document.querySelectorAll('.product-card');
    let delay = 0;
    
    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        
        // Reset animation logic
        product.style.opacity = '0';
        product.style.transform = 'translateY(20px)';
        
        if (category === 'all' || productCategory === category) {
            product.style.display = 'flex'; 
            
            // Re-animate the shown ones
            setTimeout(() => {
                product.style.transition = 'all 0.5s ease';
                product.style.opacity = '1';
                product.style.transform = 'translateY(0)';
                
                // Clear the inline transition after execution to keep hover effects working 
                setTimeout(() => {
                    product.style.transition = '';
                    product.style.transform = '';
                }, 500); 
            }, delay);
            delay += 50; 
        } else {
            product.style.display = 'none';  
        }
    });
}

// Initial product animation function
function animateProducts() {
    const products = document.querySelectorAll('.product-card');
    let delay = 0;
    products.forEach(product => {
        product.style.opacity = '0';
        product.style.transform = 'translateY('+30+'px)';
        setTimeout(() => {
            product.style.transition = 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
            product.style.opacity = '1';
            product.style.transform = 'translateY(0)';
            setTimeout(() => {
                product.style.transition = '';
            }, 600);
        }, delay);
        delay += 60;
    });
}

// ==========================================
// 3. Add to Cart Button Animation
// ==========================================
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const originalText = button.textContent;
        // Make it green and update text
        button.innerHTML = '<i class="fas fa-check"></i> Added';
        button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        button.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.4)';
        
        // Update cart counter visually
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            let count = parseInt(cartCount.innerText);
            cartCount.innerText = count + 1;
            // Pop animation on counter
            cartCount.style.transform = 'scale(1.5)';
            setTimeout(() => cartCount.style.transform = 'scale(1)', 300);
        }

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = ''; // Reverts to CSS class rules
            button.style.boxShadow = '';
        }, 2000);
    });
});

// ==========================================
// 4. Countdown Timer Logic
// ==========================================
// Set sale end dynamically to 2 days from now
const saleEnd = new Date(new Date().getTime() + (2 * 24 * 60 * 60 * 1000)); 

function updateTimer() {
    const now = new Date();
    const diff = saleEnd - now;
    
    const timerElement = document.getElementById('countdown');
    if(!timerElement) return;

    if (diff <= 0) {
        timerElement.innerText = "Sale Ended!";
        return;
    }

    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)) + Math.floor(diff / (1000 * 60 * 60 * 24)) * 24;
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // Add leading zeros
    const format = (num) => num.toString().padStart(2, '0');
    
    timerElement.innerHTML = `
        <span style="display:inline-block; margin: 0 5px;">${format(hours)}<span style="font-size:0.5em; opacity:0.7; display:block">HRS</span></span> : 
        <span style="display:inline-block; margin: 0 5px;">${format(minutes)}<span style="font-size:0.5em; opacity:0.7; display:block">MIN</span></span> : 
        <span style="display:inline-block; margin: 0 5px; color: var(--accent-glow);">${format(seconds)}<span style="font-size:0.5em; opacity:0.7; display:block; color:var(--text-primary);">SEC</span></span>
    `;
}

setInterval(updateTimer, 1000);
updateTimer();
