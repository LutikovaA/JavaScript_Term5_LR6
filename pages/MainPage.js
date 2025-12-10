
import { fetchApi } from "../modules/fetchApi.js";
import { stockUrls } from "../modules/stockUrls.js";
import { ProductCardComponent } from "../components/ProductCardComponent.js";
import { ProductPage } from "./ProductPage.js";
import { FilterComponent } from "../components/FilterComponent.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.pageRoot = document.createElement('div');
        this.pageRoot.className = 'main-page';
        this.currentFilter = '';
    }

    getHTML() {
        return `
            <h1>Список акций</h1>
            <div class="filter-section"></div>
            <div id="loading" style="display: none;">Загрузка...</div>
            <div class="stocks-container"></div>
            <div id="error" style="color: red; display: none;"></div>
        `;
    }

    async getData(filter = '') {
        try {
            this.showLoading(true);
            this.hideError();
            
            const url = filter ? `${stockUrls.getStocks()}?title=${encodeURIComponent(filter)}` : stockUrls.getStocks();
            console.log('Fetch GET запрос к:', url);
            
            const data = await fetchApi.get(url);
            this.renderData(data);
            
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
            this.showError(`Ошибка загрузки: ${error.message}`);
        } finally {
            this.showLoading(false);
        }
    }

    renderData(items) {
        const container = this.pageRoot.querySelector('.stocks-container');
        container.innerHTML = '';
        
        if (items && items.length > 0) {
            items.forEach((item) => {
                const productCard = new ProductCardComponent(container);
                productCard.render(item, this.clickCard.bind(this));
            });
        } else {
            container.innerHTML = '<p>Нет карточек для отображения</p>';
        }
    }

    onFilter(filterValue) {
        this.currentFilter = filterValue;
        this.getData(filterValue);
    }

    clickCard(id) {
        //запись в историю
        window.history.pushState({ page: 'product', id: id }, '', `#product-${id}`);
        const productPage = new ProductPage(this.parent, id);
        productPage.render();
    }
    showLoading(show) {
        const loadingElement = this.pageRoot.querySelector('#loading');
        loadingElement.style.display = show ? 'block' : 'none';
    }

    showError(message) {
        const errorElement = this.pageRoot.querySelector('#error');
        errorElement.style.display = 'block';
        errorElement.textContent = message;
    }

    hideError() {
        const errorElement = this.pageRoot.querySelector('#error');
        errorElement.style.display = 'none';
    }

    render() {
        this.parent.innerHTML = '';
        this.pageRoot.innerHTML = this.getHTML();
        this.parent.appendChild(this.pageRoot);

        //фильтрация
        const filterSection = this.pageRoot.querySelector('.filter-section');
        const filterComponent = new FilterComponent(filterSection);
        filterComponent.render(this.onFilter.bind(this));

        this.getData();
    }
}