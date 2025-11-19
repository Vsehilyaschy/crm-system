// Найденные элементы с данными в форме
const elements = {
    form: document.querySelector('#form'),
    number: document.querySelector('#number'),
    id: document.querySelector('#id'),
    date: document.querySelector('#date'),
    product: document.querySelector('#product'),
    name: document.querySelector('#name'),
    email: document.querySelector('#email'),
    phone: document.querySelector('#phone'),
    status: document.querySelector('#status'),
}

// Отображаем заявку со всеми значениями из таблицы
function renderRequest (request) {
    elements.number.innerText = request.id
    elements.id.value = request.id
    // Передаём из model.js дату и время
    elements.date.innerText = `${request.dateDate} ${request.dateTime}`
    elements.product.value = request.product
    elements.name.value = request.name
    elements.email.value = request.email
    elements.phone.value = request.phone
    elements.status.value = request.status
}

// Собрали данные из формы
function getFormInput () {
    // Можно либо собирать объект с формы через return {}, либо создать новый объект
    return new FormData(elements.form)
}

export {elements, renderRequest, getFormInput}