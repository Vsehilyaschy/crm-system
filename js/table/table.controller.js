import * as model from './../model.js'
import * as view from './table.view.js'

// Получаем данные из localStorage и добавляем в таблицу
function init () {
    const requests = model.getRequests()
    // Отображаем заявку со всеми значениями из таблицы
    view.renderRequests(requests)
    // Фильтрация по продуктам
    addEventListeners()
    // Колличество новых заявок
    const newRequestsCount = model.countNewRequests()
    view.renderBadgeNew(newRequestsCount)

    // Получение фильтра, который активен в данный момент
    const filter = model.getFilter()

    // Визуально обновляет фильтры на странице при обновлении
    view.updateFilter(filter)
}

// Фильтрация по продуктам
function addEventListeners () {
    // Вешаем прослушку на выбор
    view.elements.select.addEventListener('change', filterProducts)
    // Слушаем клик внутри верхнего фильтра по статусу
    view.elements.topStatusBar.addEventListener('click', filterByStatus)
    // Слушаем клик внутри левого меню по статусам
    view.elements.leftStatusLinks.forEach((link) => {
        link.addEventListener('click', filterByStatus)
    })
}

// Запускает методы из model.js, которые будут фильтровать продукты
function filterProducts () {
    // Меняем свойство products на значение, которое было выбрано
    const filter = model.changeFilter('products', this.value)

    // Сюда передаём полученное значение фильтра
    const filteredRequests = model.filterRequests(filter)

    // Через функцию renderRequests() отображаем заявку с выбранными значениями фильтра
    view.renderRequests(filteredRequests)
}

// Нужно получить значение с верхнего фильтра и с левого меню
function filterByStatus (event) {
    // Меняем значение фильтра по статусу и будем устанавливать его по data-атрибуту
    const filter = model.changeFilter('status', event.target.dataset.value)
    // Фильтрует заявки по статусу
    const filteredRequests = model.filterRequests(filter)
    // Вернёт отфильтрованные заявки по статусу
    view.renderRequests(filteredRequests)
    // Обновить верхний фильтр и выбрать активный элемент
    view.updateStatusLinks(event.target.dataset.value)
}

init ()