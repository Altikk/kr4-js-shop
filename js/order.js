const form = document.querySelector('.contacts_form form');
const customer = form.querySelector('#name');
const email = form.querySelector('#email');
const morty = form.querySelector('#morty');
const feedback = form.querySelector('#feedback');
const selectedId = new URLSearchParams(location.search).get('product');

for (const product of products) {
    const option = document.createElement('option');
    option.value = product.id;
    option.textContent = product.name;
    option.selected = product.id === selectedId;
    morty.append(option);
}

function showError(field, message) {
    field.setAttribute('aria-invalid', String(Boolean(message)));
    form.querySelector('#' + field.id + '-error').textContent = message;
}

form.addEventListener('input', event => {
    feedback.textContent = '';
    if (event.target.hasAttribute('aria-invalid')) showError(event.target, '');
});

form.addEventListener('submit', event => {
    event.preventDefault();
    showError(customer, customer.value.trim().length < 2 ? 'Введите имя из двух или более символов.' : '');
    showError(email, email.validity.valid && email.value.split('@')[1].includes('.')
        ? '' : 'Укажите адрес почты, например rick@example.com.');
    showError(morty, morty.value ? '' : 'Выберите Морти для заказа.');

    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) {
        feedback.textContent = 'Исправьте ошибки в форме.';
        invalid.focus();
        return;
    }

    feedback.textContent = customer.value.trim() + ', данные для заказа «' +
        morty.selectedOptions[0].textContent + '» заполнены верно. Это учебная форма, заказ не отправлен.';
});
