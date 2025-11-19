import * as model from './../model.js'
import * as view from './edit.view.js'

// Производим функции на запуск
function init() {
    // Получили ID
    const id = getRequestId()
    // Достаём эту заявку из localStorage и получаем по ней данные
    const request = model.getRequestById(id)
    // Принимает данные этой заявки и отображать её на странице
    view.renderRequest(request)
    // Собираем данные из формы, когда пользователь изменил данные
    setupEventListeners()
}

// Собираем данные из формы, когда пользователь "сохранил изменения"
function setupEventListeners () {
    view.elements.form.addEventListener('submit', formSubmitHandler)
}

// Производит сбор данных с формы и поведение при отправке формы
function formSubmitHandler (event) {
    // Отмена отправки формы
    event.preventDefault()
    // Собрали данные из формы
    const formData = view.getFormInput()
    // Передаём сохранённые данные для обновления заявки
    model.updateRequest(formData)
    // После сохранения переместиться на страницу с таблицей
    window.location = './table.html'
}

// Получение ID из строки запроса
function getRequestId () {
    // Получение значения параметра из строки запроса
    const params = new URLSearchParams(window.location.search)
    // Для того, чтобы получить из данного объекта ID, используется метод get
    return params.get('id')
}

init()