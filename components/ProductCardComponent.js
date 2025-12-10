export class ProductCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    render(data, clickHandler) {
        const card = document.createElement('div');
        card.className = 'stock-card';
        card.innerHTML = `
            <img src="${data.src}" alt="${data.title}">
            <h3>${data.title}</h3>
            <p>${data.text}</p>
            ${clickHandler ? '<button>Подробнее</button>' : ''}
        `;
        
        if (clickHandler) {
            card.querySelector('button').addEventListener('click', () => {
                clickHandler(data.id);
            });
        }
        
        this.parent.appendChild(card);
    }
}