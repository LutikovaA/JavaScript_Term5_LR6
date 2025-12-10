import { MainPage } from './pages/MainPage.js';
//import { ProductPage } from './pages/ProductPage.js';


//обрабатываемкнопоки "назад/вперед" браузера
window.addEventListener('popstate', (event) => {
    const app = document.getElementById('app');
    if (event.state && event.state.page === 'product') {
        //возврат к продукту
        import('./pages/ProductPage.js')
        .then(module => {
            const productPage = new module.ProductPage(app, event.state.id);
            productPage.render();
        });
    } else {
        //возврат на главную
        const mainPage = new MainPage(app);
        mainPage.render();
    }
});

const app = document.getElementById('app');
const mainPage = new MainPage(app);
mainPage.render();