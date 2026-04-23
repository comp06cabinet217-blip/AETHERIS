document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('registrationForm');
    const tableBody = document.getElementById('tableBody');
    const adminLink = document.getElementById('adminLink');

    // Функція для перевірки, чи зареєстрований користувач
    function checkAuth() {
        const isRegistered = localStorage.getItem('isRegistered');
        if (adminLink) {
            // Якщо прапорець є, показуємо посилання, якщо немає — приховуємо
            adminLink.style.display = isRegistered === 'true' ? 'inline-block' : 'none';
        }
    }

    // Викликаємо перевірку при завантаженні сторінки
    checkAuth();

    // 1. Обробка реєстрації
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message');

            if (!email.toLowerCase().endsWith('@gmail.com')) {
                message.style.color = 'var(--error)';
                message.innerText = "Помилка: Дозволено лише пошту @gmail.com";
                return;
            }

            // Зберігаємо дані учасника
            const users = JSON.parse(localStorage.getItem('summit_users') || '[]');
            users.push({ name, email });
            localStorage.setItem('summit_users', JSON.stringify(users));

            // Створюємо "сесію" реєстрації
            localStorage.setItem('isRegistered', 'true');

            message.style.color = 'var(--accent)';
            message.innerText = "Реєстрація успішна! Тепер вам доступна Панель керування.";
            
            // Оновлюємо видимість меню без перезавантаження
            checkAuth();
            regForm.reset();
        });
    }

    // 2. Відображення таблиці (для admin.html)
    if (tableBody) {
        const users = JSON.parse(localStorage.getItem('summit_users') || '[]');
        tableBody.innerHTML = users.map((user, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
            </tr>
        `).join('');
    }
});

// Функція очищення (скидає і список, і статус реєстрації)
function clearData() {
    if (confirm("Видалити всі дані та вийти?")) {
        localStorage.removeItem('summit_users');
        localStorage.removeItem('isRegistered');
        window.location.href = 'index.html';
    }
}
document.addEventListener('DOMContentLoaded', () => {
    // ... ваш попередній код (валідація реєстрації тощо) ...

    const tableBody = document.getElementById('tableBody');

    if (tableBody) {
        renderTable(); // Виносимо рендер у окрему функцію для зручності
    }
});

// Функція для відмальовування таблиці
function renderTable() {
    const tableBody = document.getElementById('tableBody');
    const users = JSON.parse(localStorage.getItem('summit_users') || '[]');
    
    if (users.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Список порожній</td></tr>';
        return;
    }

    tableBody.innerHTML = users.map((user, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>
                <button onclick="deleteUser(${index})" class="btn-delete">Видалити</button>
            </td>
        </tr>
    `).join('');
}

// Функція видалення одного учасника
function deleteUser(index) {
    let users = JSON.parse(localStorage.getItem('summit_users') || '[]');
    
    // Видаляємо 1 елемент за вказаним індексом
    users.splice(index, 1);
    
    // Зберігаємо оновлений масив назад у пам'ять
    localStorage.setItem('summit_users', JSON.stringify(users));
    
    // Оновлюємо таблицю на екрані
    renderTable();
}

// Повне очищення (ваша попередня функція)
function clearData() {
    if (confirm("Видалити всіх зареєстрованих учасників?")) {
        localStorage.removeItem('summit_users');
        renderTable();
    }
}