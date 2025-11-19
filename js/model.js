// Сюда попадают все заявки, которые будут попадать
const requests = loadRequests();

// Конструктор
class Request {
    constructor(id, name, phone, email, product) {
        this.id = id
        this.name = name
        this.phone = phone
        this.email = email
        this.product = product
        // toISOString() - международный формат времени, на основе которого можно создать дату и время для любого часового пояса
        this.date = new Date().toISOString()
        this.status = 'new'
    }
}

// Объект, в котором названиями свойств будут псевдонимы, а значения будут уже названия на русском
const products = {
    'course-html': 'Курс по вёрстке',
    'course-js': 'Курс по JavaScript',
    'course-vue': 'Курс по Vue JS',
    'course-php': 'Курс по PHP',
    'course-wordpress': 'Курс по WordPress',
}

// Названия статусов с разметки, а значения будут на русском
const statuses = {
    'new': 'Новая',
    'inwork': 'В работе',
    'complete': 'Завершена',
}

// Работа фильтра
const filter = loadFilter ()

// Описывает текущее состояние фильтра
function loadFilter () {
    // Стартовая позиция фильтра
    let filter = {
        products: 'all',
        status: 'all'
    }

    // Сохранённый фильтр в localStorage
    if (localStorage.getItem('filter')) {
        filter = JSON.parse(localStorage.getItem('filter'))
    }
    
    return filter
}

// Функция изменяет свойство фильтра на то значение, на которое нужно изменить
function changeFilter (property, value) {
    filter[property] = value
    // Сохраняем фильтр в localStorage при каждом изменении
    localStorage.setItem('filter', JSON.stringify(filter))
    // Возвращает его же
    return filter
}

// Функция принимает filter и на основании него будут фильтроваться заявки
function filterRequests (filter) {
    // То что мы хотим отобразить после фильтра, попадает в массив
    let filteredRequests

    // Фильтрация по продукту
    if (filter.products !== 'all') {
        // .filter() позволяет получить новый массив, отфильтровав элементы с помощью переданной колбэк-функции. Колбэк-функция будет вызвана для каждого элемента массива и по результату функции примет решение включать этот элемент в новый массив или нет.
        filteredRequests = requests.filter((request) => request.product === filter.products)
    } else {
        // Если в фильтре 'all' - отобразить диструктурированный массив со всеми имеющимися заявками
        filteredRequests = [...requests]
    }

    // Фильтрация по статусу
    if (filter.status !== 'all') {
        // Тогда мы обращаемся к уже отфильтрованным заявкам и через метод filter() проверяем равен ли статус значению filter.status
        filteredRequests = filteredRequests.filter((request) => request.status === filter.status)
    }

    // Возвращаем отфильтрованные заявки для отображения
    // Функция prepareRequests() возвращает дату, названия продуктов и статусов на русском
    return prepareRequests(filteredRequests)
}

// Возвращает количество заявок
function countNewRequests () {
    // Проходимся по всему массиву с заявками и фильтруем до только новых
    const newRequests = requests.filter((el) => el.status === 'new')
    // Возвращаем длину массива = количество новых заявок
    return newRequests.length
}

// Функция "Добавить заявку"
function addRequest (formData) {
    // Определяем ID
    const id = requests.length > 0 ? requests[requests.length - 1]['id'] + 1 : 1

    // Создаём заявку
    const request = new Request(id, formData.get('name'), formData.get('phone'), formData.get('email'), formData.get('product'))

    // Добавляем в массив с заявками
    requests.push(request)

    // Сохранить в localStorage
    saveRequests()
}

// Функция для сохранения данных в localStorage
function saveRequests () {
    localStorage.setItem('requests', JSON.stringify(requests))
}

// Функция, которая подгружает данные из localStorage и записывает их в массив
function loadRequests () {
    return localStorage.getItem('requests') ? JSON.parse(localStorage.getItem('requests')) : [];
}

function getRequests () {
    // Возвращаем отфильтрованные заявки
    return filterRequests(filter)
}

// Принимает заявки, обрабатывает и возвращать уже обработанный массив с заявками, где дата уже будет в нужном формате
function prepareRequests (requests) {
    // Метод map обходит массив, видоизменяет каждый элемент массива и возвращает новый массив
    return requests.map((item) => {
        return {
            ...item,
            // Дата международного формата
            dateToDisplay: new Date(item.date).toLocaleDateString(),
            // Получаем названия продуктов на русском в таблице
            productName: products[item.product],
            // Получаем названия статусов на русском в таблице
            statusName: statuses[item.status]
        }
    })
}

// Достаём эту заявку из localStorage и получаем по ней данные
function getRequestById (id) {
    // Возвращаем ту заявку, которая соответствует id
    const request = requests.find((item) => item.id == id)

    // Получение только даты
    request.dateDate = new Date(request.date).toLocaleDateString()

    // Получаем только время
    request.dateTime = new Date(request.date).toLocaleTimeString()

    return request
}

// Передаём сохранённые данные для обновления заявки
function updateRequest (formData) {
    // Находим ID искомой заявки
    const request = getRequestById(formData.get('id'))

    // Обновляем данные по заявке
    request.name = formData.get('name')
    request.email = formData.get('email')
    request.phone = formData.get('phone')
    request.product = formData.get('product')
    request.status = formData.get('status')

    // Сохранение заявки в localStorage
    saveRequests();
}

function getFilter () {
    // Чтобы его нельзя было изменить, мы копируем объект фильтра и возвращаем его копию для того, чтобы view уже работал на основе его копии и никак не мог изменить главный фильтр напрямую
    return {...filter}
}

export {addRequest, getRequests, getRequestById, updateRequest, changeFilter, filterRequests, countNewRequests, getFilter}