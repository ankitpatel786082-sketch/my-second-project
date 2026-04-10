// Image data with categories
const images = [
    { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', title: 'Mountain Paradise', category: 'nature' },
    { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400', title: 'Forest Light', category: 'nature' },
    { src: 'https://images.unsplash.com/photo-1551524160-a5491819a61c?w=400', title: 'City Skyline', category: 'city' },
    { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', title: 'Urban Lights', category: 'city' },
    { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400', title: 'Delicious Sushi', category: 'food' },
    { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400', title: 'Pizza Time', category: 'food' },
    { src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400', title: 'Abstract Colors', category: 'abstract' },
    { src: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400', title: 'Geometric Art', category: 'abstract' },
    { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400', title: 'Ocean Waves', category: 'nature' },
    { src: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400', title: 'Night City', category: 'city' },
    { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400', title: 'Coffee Art', category: 'food' },
    { src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', title: 'Digital Waves', category: 'abstract' }
];

let currentIndex = 0;
let filteredImages = [...images];

// DOM Elements
const gallery = document.getElementById('gallery');
const filterBtns = document.querySelectorAll('.filter-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const lightbox = document.getElementById('lightbox');
const closeBtn = document.getElementById('closeBtn');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

// Initialize gallery
function initGallery() {
    renderGallery(filteredImages);
    updateNavButtons();
}

// Render gallery items
function renderGallery(imageList) {
    gallery.innerHTML = '';
    
    imageList.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.index = index;
        
        galleryItem.innerHTML = `
            <img src="${image.src}" alt="${image.title}">
            <div class="overlay">
                <h3>${image.title}</h3>
                <p class="category">${image.category.toUpperCase()}</p>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openLightbox(index));
        gallery.appendChild(galleryItem);
    });
    
    // Add animation classes
    setTimeout(() => {
        document.querySelectorAll('.gallery-item').forEach((item, i) => {
            setTimeout(() => item.classList.add('show'), i * 100);
        });
    }, 100);
}

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        if (filter === 'all') {
            filteredImages = [...images];
        } else {
            filteredImages = images.filter(img => img.category === filter);
        }
        
        currentIndex = 0;
        renderGallery(filteredImages);
        updateNavButtons();
    });
});

// Navigation
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        openLightbox(currentIndex);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentIndex < filteredImages.length - 1) {
        currentIndex++;
        openLightbox(currentIndex);
    }
});

function updateNavButtons() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === filteredImages.length - 1;
}

// Lightbox functionality
function openLightbox(index) {
    currentIndex = index;
    const image = filteredImages[index];
    
    lightboxImg.src = image.src;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category.toUpperCase();
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

lightboxPrev.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        openLightbox(currentIndex);
    }
});

lightboxNext.addEventListener('click', () => {
    if (currentIndex < filteredImages.length - 1) {
        currentIndex++;
        openLightbox(currentIndex);
    }
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        lightboxPrev.click();
    } else if (e.key === 'ArrowRight') {
        lightboxNext.click();
    }
});

// Initialize
initGallery();