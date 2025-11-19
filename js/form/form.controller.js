import getRandomData from "./form.test-data.js"
import * as view from './form.view.js'
import * as model from './../model.js'

// Получили рандомные данные и передали их во View
function init () {
    renderTestData()
    setupEventListeners()
}

// Прослушка обработки формы
function setupEventListeners () {
    view.elements.form.addEventListener('submit', formSubmitHandler)
}

// Функция, которая генерирует тестовые данные
function renderTestData () {
    view.insertTestData(getRandomData())
}

// Получаем данные из формы
function formSubmitHandler (event) {
    event.preventDefault()
    const formData = view.getFormInput()
    model.addRequest(formData)
    view.clearForm()
    renderTestData()
}

init()