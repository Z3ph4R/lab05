// js/api.js
const API_URL = 'http://localhost:3000/services';

export async function getServices() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Не вдалося завантажити послуги');
    return res.json();
}

export async function getServiceById(id) {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Не вдалося отримати послугу');
    return res.json();
}

export async function createService(data) {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Не вдалося створити послугу');
    return res.json();
}

export async function updateService(id, data) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Не вдалося оновити послугу');
    return res.json();
}

export async function deleteService(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Не вдалося видалити послугу');
    return true;
}