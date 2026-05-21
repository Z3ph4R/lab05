// js/catalog.js
import { getServices, createService, updateService, deleteService } from './api.js';

let allServices = [];

document.addEventListener('DOMContentLoaded', init);

function init() {
    loadServices();

    // Кнопка "Додати послугу"
    document.getElementById('add-new-btn').addEventListener('click', showCreateForm);

    // Пошук і фільтри
    document.getElementById('search-input').addEventListener('input', applyFilters);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyFilters();
        });
    });

    document.getElementById('sort-select').addEventListener('change', applyFilters);
}

// Завантаження даних з сервера
async function loadServices() {
    const container = document.getElementById('catalog-container');
    const loading = document.getElementById('loading');
    const errorBlock = document.getElementById('error-block');
    const emptyBlock = document.getElementById('empty-block');

    try {
        loading.style.display = 'flex';
        errorBlock.style.display = 'none';
        emptyBlock.style.display = 'none';

        allServices = await getServices();
        renderServices(allServices);

    } catch (error) {
        console.error(error);
        errorBlock.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

// Рендеринг карток
function renderServices(services) {
    const container = document.getElementById('catalog-container');
    container.innerHTML = '';

    if (services.length === 0) {
        document.getElementById('empty-block').style.display = 'block';
        return;
    }

    services.forEach(service => {
        const cardHTML = `
            <div class="service-card">
                <div class="card-image">
                    <img src="${service.image || 'https://picsum.photos/id/' + (service.id + 20) + '/600/400'}" 
                         alt="${service.title}">
                </div>
                <div class="card-content">
                    <span class="category-tag">${getCategoryName(service.category)}</span>
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                    <div class="card-footer">
                        <div class="price">
                            <strong>${service.price.toLocaleString('uk-UA')} грн</strong>
                            <small>${service.duration || '—'}</small>
                        </div>
                        <div class="actions">
                            <button class="edit-btn" data-id="${service.id}">✏️</button>
                            <button class="delete-btn" data-id="${service.id}">🗑️</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });

    attachCardListeners();
}

// Прикріплення обробників до кнопок
function attachCardListeners() {
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => editService(btn.dataset.id));
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteServiceHandler(btn.dataset.id));
    });
}

// Видалення
async function deleteServiceHandler(id) {
    if (!confirm('Ви впевнені, що хочете видалити цю послугу?')) return;

    try {
        await deleteService(id);
        loadServices(); // оновлюємо список
    } catch (err) {
        alert('Помилка видалення: ' + err.message);
    }
}

// Форма створення (проста версія через prompt, можна замінити на модальне вікно)
function showCreateForm() {
    const title = prompt("Назва послуги:");
    if (!title) return;

    const price = parseInt(prompt("Ціна (грн):", "5000")) || 5000;
    const category = prompt("Категорія (landing / corporate / ecommerce):", "landing") || "landing";
    const duration = prompt("Термін виконання:", "10 днів") || "10 днів";
    const description = prompt("Короткий опис:") || "Опис послуги...";

    const newService = {
        title,
        category,
        price,
        duration,
        description,
        featured: false
    };

    createService(newService)
        .then(() => {
            alert("Послугу успішно додано!");
            loadServices();
        })
        .catch(err => alert('Помилка створення: ' + err.message));
}

// Редагування
async function editService(id) {
    const service = allServices.find(s => s.id == id);
    if (!service) return;

    const newTitle = prompt("Нова назва:", service.title);
    if (newTitle === null) return;

    try {
        await updateService(id, { title: newTitle });
        loadServices();
    } catch (err) {
        alert('Помилка оновлення: ' + err.message);
    }
}

// Фільтрація та сортування
function applyFilters() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const sortMode = document.getElementById('sort-select').value;

    let filtered = allServices.filter(service => {
        const matchesSearch = service.title.toLowerCase().includes(query) ||
                            (service.description && service.description.toLowerCase().includes(query));
        const matchesCategory = activeFilter === 'all' || service.category === activeFilter;
        return matchesSearch && matchesCategory;
    });

    // Сортування
    if (sortMode === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-high') filtered.sort((a, b) => b.price - a.price);

    renderServices(filtered);
}

function getCategoryName(cat) {
    const map = {
        landing: "Лендінг",
        corporate: "Корпоративний",
        ecommerce: "Інтернет-магазин"
    };
    return map[cat] || cat;
}