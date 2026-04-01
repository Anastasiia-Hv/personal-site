// JavaScript файл для сторінки з таблицями (program.html)

// Функція для підсвічування рядків таблиці
function highlightTableRows() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        const rows = table.querySelectorAll('tr');
        rows.forEach((row, index) => {
            if (index % 2 === 0 && index !== 0) {
                row.style.backgroundColor = '#f9f9f9';
            } else if (index !== 0) {
                row.style.backgroundColor = '#ffffff';
            }
        });
    });
}

// Функція для додавання стилів при наведенні
function addHoverEffects() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        const rows = table.querySelectorAll('tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#f1f1f1';
            });
            row.addEventListener('mouseleave', function() {
                const index = Array.from(row.parentNode.children).indexOf(row);
                if (index % 2 === 0 && index !== 0) {
                    this.style.backgroundColor = '#f9f9f9';
                } else if (index !== 0) {
                    this.style.backgroundColor = '#ffffff';
                } else {
                    this.style.backgroundColor = '';
                }
            });
        });
    });
}

// Функція для адаптації таблиць
function makeTablesResponsive() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        if (!table.parentElement.classList.contains('table-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.classList.add('table-wrapper');
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
}

// Викликаємо функції при завантаженні сторінки
window.onload = function() {
    makeTablesResponsive();
    highlightTableRows();
    addHoverEffects();
    console.log("Сторінка з таблицями завантажена");
};