// DOM elements
const elements = {
    form: document.querySelector('#form'),
    name: document.querySelector('#name'),
    phone: document.querySelector('#phone'),
    email: document.querySelector('#email'),
    product: document.querySelector('#product'),
}

// Функция, которая вставляет тестовые данные в форму
function insertTestData (data) {
    elements.name.value = data.name;
    elements.phone.value = data.phone;
    elements.email.value = data.email;
    elements.product.value = data.product;
}

// Получить ввод с формы
function getFormInput () {
    return new FormData(elements.form)
}

// Очищает форму
function clearForm () {
    elements.form.reset()
}

export {elements, insertTestData, getFormInput, clearForm}