const elements = {
    table: document.querySelector('#tbody'),
	select: document.querySelector('#productSelect'),
	topStatusBar: document.querySelector('#topStatusBar'),
	leftStatusLinks: document.querySelectorAll('[data-role="left-status"]'),
	leftPanelNav: document.querySelector('.left-panel__navigation'),
	// Поиск бейджа у левого фильтра "Новые"
	badgeNew: document.querySelector('#badge-new')
}

function renderRequests (requests) {
    // Очистили тестовые данные
    elements.table.innerHTML = ''

	// Классы статусов для отображения
	const badges = {
		new: 'badge-danger',
		inwork: 'badge-warning',
		complete: 'badge-success',
	}

    // Разметка, которую мы будем добавлять на страницу
    for (let request of requests) {
        const template = `<tr>
							<th scope="row">${request.id}</th>
							<td>${request.dateToDisplay}</td>
							<td>${request.productName}</td>
							<td>${request.name}</td>
							<td>${request.email}</td>
							<td>${request.phone}</td>
							<td>
								<div class="badge badge-pill ${badges[request.status]}">${request.statusName}</div>
							</td>
							<td>
								<a href="edit.html?id=${request.id}">Редактировать</a>
							</td>
						</tr>`

                        elements.table.insertAdjacentHTML('beforeend', template)
    }
}

// Найдём ссылку у верхнего фильтра и добавим класс для активного статуса
function updateStatusLinks (value) {
	// Меняем статус бар у верхнего фильтра
	// Убираем у всех ссылок <a> класс active
	elements.topStatusBar.querySelectorAll('a').forEach((link) => link.classList.remove('active'))
	// добавляем класс active выбранному элементу
	elements.topStatusBar.querySelector(`a[data-value="${value}"]`).classList.add('active')

	// Меняем статус бар у левого фильтра
	// Убираем класс active со всего левого фильтра
	elements.leftStatusLinks.forEach((link) => link.classList.remove('active'))
	// добавляем класс active выбранному элементу
	elements.leftPanelNav.querySelector(`a[data-value="${value}"]`).classList.add('active')
}

// Указать значение новых заявок слева в фильтре
function renderBadgeNew (number) {
	elements.badgeNew.innerText = number

	// Если новых нет, убираем отображение счётчика
	if (number === 0) {
		elements.badgeNew.classList.add('none')
	} else {
		elements.badgeNew.classList.remove('none')
	}
}

// Обновляет фильтры после перезагрузки страницы
function updateFilter (filter) {
	// Обновляем продукты
	elements.select.value = filter.products

	// Обновляем верхний статус
	// Убираем у всех ссылок <a> класс active
	elements.topStatusBar.querySelectorAll('a').forEach((link) => link.classList.remove('active'))
	// добавляем класс active выбранному элементу
	elements.topStatusBar.querySelector(`a[data-value="${filter.status}"]`).classList.add('active')

	// Обновляем левый статус
	// Убираем класс active со всего левого фильтра
	elements.leftStatusLinks.forEach((link) => link.classList.remove('active'))
	// добавляем класс active выбранному элементу
	elements.leftPanelNav.querySelector(`a[data-value="${filter.status}"]`).classList.add('active')
}

export {elements, renderRequests, updateStatusLinks, renderBadgeNew, updateFilter}