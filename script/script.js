// Основний JavaScript файл

// Функція для перевірки підтримки JavaScript
function checkJavaScriptSupport() {
    console.log("JavaScript підтримується та працює");
}

// Функція для адаптивного меню (додатково)
function setupMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu && window.innerWidth <= 768) {
        // Можна додати додаткову логіку для мобільного меню
        console.log("Мобільна версія сайту активована");
    }
}

// Функція для підсвічування активного пункту меню
function highlightActiveMenu() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-item a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.style.backgroundColor = '#ddd';
            link.style.borderRadius = '5px';
            link.style.textDecoration = 'underline';
        }
    });
}

// Викликаємо функції при завантаженні сторінки
window.onload = function() {
    checkJavaScriptSupport();
    setupMobileMenu();
    highlightActiveMenu();
};

// Слідкуємо за зміною розміру вікна
window.addEventListener('resize', function() {
    setupMobileMenu();
});