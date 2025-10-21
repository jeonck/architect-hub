// Architect Hub - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Add click event to clap button functionality
    const clapButton = document.createElement('button');
    clapButton.innerHTML = '👏 Clap';
    clapButton.classList.add('clap-button');
    clapButton.addEventListener('click', function() {
        // Animation effect
        this.classList.add('clapped');
        setTimeout(() => {
            this.classList.remove('clapped');
        }, 300);
    });

    // Add floating action button for sharing
    const fab = document.createElement('div');
    fab.classList.add('fab');
    fab.innerHTML = '🔗';
    fab.title = 'Share article';
    fab.addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: 'Architect Hub - Database Performance Insights',
                text: 'Essential architecture insights for building scalable systems',
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback for browsers that don't support Web Share API
            alert('Sharing not supported in your browser. Copy the URL to share.');
        }
    });

    document.body.appendChild(fab);

    // Category filtering functionality
    const categoryButtons = document.querySelectorAll('.category-btn');
    const articles = document.querySelectorAll('.article-card');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get selected category
            const selectedCategory = this.getAttribute('data-category');
            
            // Filter articles based on selected category
            articles.forEach(article => {
                const articleCategories = article.getAttribute('data-category').split(' ');
                
                if (selectedCategory === 'all' || articleCategories.includes(selectedCategory)) {
                    article.classList.remove('hidden');
                } else {
                    article.classList.add('hidden');
                }
            });
        });
    });

    // Add scroll-to-top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.classList.add('scroll-top');
    scrollTopBtn.title = 'Scroll to top';
    scrollTopBtn.style.display = 'none';
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollTopBtn);

    // Show/hide scroll-to-top button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    console.log('Architect Hub site loaded successfully!');
});