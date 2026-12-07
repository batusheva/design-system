
// ==========================================
// BUTTON PLAYGROUND
// Работает только на странице buttons.html
// ==========================================


const demoButton = document.getElementById('demoButton');

if (demoButton) {
    const stateSelect = document.getElementById('stateSelect');
    const sizeSelect = document.getElementById('sizeSelect');
    const styleSelect = document.getElementById('styleSelect');

    const counterToggle = document.getElementById('counterToggle');
    const leftIconToggle = document.getElementById('leftIconToggle');
    const rightIconToggle = document.getElementById('rightIconToggle');

    function updateButton() {
        const state = stateSelect?.value || 'default';
        const size = sizeSelect?.value || 'default';
        const style = styleSelect?.value || 'primary';

        // Сбрасываем предыдущие классы
        demoButton.classList.remove(
            'state-hover',
            'state-active',
            'state-disabled',
            'state-focus',
            'size-small',
            'size-large',
            'size-default',
            'style-outline'
        );

        // Состояние
        if (state !== 'default') {
            demoButton.classList.add(`state-${state}`);
        }

        // Размер
        if (size === 'default') {
            demoButton.classList.add('size-default');
        } else {
            demoButton.classList.add(`size-${size}`);
        }

        // Стиль
        if (style === 'outline') {
            demoButton.classList.add('style-outline');
        }

        // Отключение кнопки
        demoButton.disabled = state === 'disabled';

        // Содержимое кнопки
        const leftIcon = leftIconToggle?.checked ? '← ' : '';
        const rightIcon = rightIconToggle?.checked ? ' →' : '';
        const counter = counterToggle?.checked ? ' (3)' : '';

        demoButton.textContent =
            leftIcon + 'Button' + counter + rightIcon;
    }

    // Слушатели изменений
    [
        stateSelect,
        sizeSelect,
        styleSelect,
        counterToggle,
        leftIconToggle,
        rightIconToggle
    ].forEach(control => {
        control?.addEventListener('change', updateButton);
    });

    // Начальное состояние
    updateButton();
}



// ==========================================
// COLOR PALETTE
// Работает только на странице index.html
// ==========================================


document.querySelectorAll('.swatch').forEach(s => {
    s.addEventListener('click', async () => {
        const colorVariable = s.dataset.color;

        const hex = getComputedStyle(document.documentElement)
            .getPropertyValue(colorVariable)
            .trim();

        if (!hex) return;

        try {
            await navigator.clipboard.writeText(hex);
        } catch (e) {}

        const toast = document.getElementById('toast');

        if (toast) {
            toast.textContent = hex.toUpperCase() + ' — скопировано';
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 1500);
        }
    });
});

const playgroundInput = document.getElementById('playgroundInput');
const playgroundStyle = document.getElementById('playgroundStyle');
const playgroundOutput = document.getElementById('playgroundOutput');

if (playgroundInput && playgroundStyle && playgroundOutput) {
    function updatePlayground() {
        playgroundOutput.textContent = playgroundInput.value || 'Your text will appear here';
        playgroundOutput.className = playgroundStyle.value;
    }

    playgroundInput.addEventListener('input', updatePlayground);
    playgroundStyle.addEventListener('change', updatePlayground);

    updatePlayground();
}