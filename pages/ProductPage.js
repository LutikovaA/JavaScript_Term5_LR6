import { fetchApi } from "../modules/fetchApi.js";
import { stockUrls } from "../modules/stockUrls.js";
import { ProductCardComponent } from "../components/ProductCardComponent.js";
import { BackButtonComponent } from "../components/BackButtonComponent.js";
import { MainPage } from "./MainPage.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    getHTML() {
        return `
            <div class="product-page">
                <div class="product-actions"></div>
                <div id="loading" style="display: none;">Загрузка карточки...</div>
                <div class="product-container"></div>
                <div id="error" style="color: red; display: none;"></div>
            </div>
        `;
    }

    async getData() {
        try {
            this.showLoading(true);
            this.hideError();
            
            console.log('Fetch GET запрос карточки:', stockUrls.getStockById(this.id));
            const data = await fetchApi.get(stockUrls.getStockById(this.id));
            this.renderData(data);
            
        } catch (error) {
            console.error('Ошибка загрузки карточки:', error);
            this.showError(`Ошибка загрузки карточки: ${error.message}`);
        } finally {
            this.showLoading(false);
        }
    }

    renderData(item) {
        const container = this.parent.querySelector('.product-container');
        container.innerHTML = '';
        const product = new ProductCardComponent(container);
        product.render(item);
    }



    async deleteCard() {
        if (confirm('Вы уверены, что хотите удалить эту карточку?')) {
            try {
                console.log('Fetch DELETE запрос для ID:', this.id);
                
                await fetchApi.delete(stockUrls.removeStockById(this.id));
                alert('Карточка успешно удалена');
                this.clickBack();
                
            } catch (error) {
                console.error('Ошибка удаления:', error);
                alert(`Ошибка при удалении: ${error.message}`);
            }
        }
    }

    clickBack() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    showLoading(show) {
        const loadingElement = this.parent.querySelector('#loading');
        if (loadingElement) {
            loadingElement.style.display = show ? 'block' : 'none';
        }
    }

    showError(message) {
        const errorElement = this.parent.querySelector('#error');
        errorElement.style.display = 'block';
        errorElement.textContent = message;
    }

    hideError() {
        const errorElement = this.parent.querySelector('#error');
        errorElement.style.display = 'none';
    }

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        //назад
        const backButton = new BackButtonComponent(this.parent.querySelector('.product-actions'));
        backButton.render(this.clickBack.bind(this));

        //удаление
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Удалить карточку';
        deleteButton.className = 'delete-button';
        deleteButton.addEventListener('click', this.deleteCard.bind(this));
        this.parent.querySelector('.product-actions').appendChild(deleteButton);

        this.getData();
    }
}