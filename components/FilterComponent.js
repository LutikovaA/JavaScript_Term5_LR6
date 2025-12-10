export class FilterComponent {
    constructor(parent) {
        this.parent = parent;
    }

    render(onFilter) {
        const filterContainer = document.createElement('div');
        filterContainer.className = 'filter-container';
        filterContainer.innerHTML = `
            <input type="text" id="filter-input" placeholder="Фильтр по названию...">
            <button id="filter-button">Применить фильтр</button>
            <button id="clear-filter">Сбросить</button>
        `;

        const filterInput = filterContainer.querySelector('#filter-input');
        const filterButton = filterContainer.querySelector('#filter-button');
        const clearButton = filterContainer.querySelector('#clear-filter');

        filterButton.addEventListener('click', () => {
            const filterValue = filterInput.value.trim();
            onFilter(filterValue);
        });

        clearButton.addEventListener('click', () => {
            filterInput.value = '';
            onFilter('');
        });

        //фильтрация при нажатии enter
        filterInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const filterValue = filterInput.value.trim();
                onFilter(filterValue);
            }
        });

        this.parent.appendChild(filterContainer);
    }
}