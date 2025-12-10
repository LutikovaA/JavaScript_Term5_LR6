export class BackButtonComponent {
    constructor(parent) {
        this.parent = parent;
    }

    render(clickHandler) {
        const button = document.createElement('button');
        button.textContent = 'Назад';
        button.addEventListener('click', clickHandler);
        this.parent.appendChild(button);
    }
}