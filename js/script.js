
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

        // Содержимое кнопки (стрелка — иконка Navigation 19 из пака ДС)
        const ARROW = '<svg class="btn-arrow" viewBox="32 32 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M45 50.7501C44.9015 50.7506 44.8038 50.7313 44.7128 50.6936C44.6218 50.6558 44.5392 50.6002 44.47 50.5301C44.3295 50.3895 44.2507 50.1988 44.2507 50.0001C44.2507 49.8013 44.3295 49.6107 44.47 49.4701L49.94 44.0001L44.47 38.5301C44.3375 38.3879 44.2654 38.1999 44.2688 38.0056C44.2723 37.8113 44.351 37.6259 44.4884 37.4885C44.6258 37.3511 44.8112 37.2723 45.0055 37.2689C45.1998 37.2655 45.3878 37.3376 45.53 37.4701L51.53 43.4701C51.6705 43.6107 51.7493 43.8013 51.7493 44.0001C51.7493 44.1988 51.6705 44.3895 51.53 44.5301L45.53 50.5301C45.4608 50.6002 45.3782 50.6558 45.2872 50.6936C45.1962 50.7313 45.0985 50.7506 45 50.7501Z" fill="currentColor"/><path d="M51 44.7501H37C36.8011 44.7501 36.6103 44.6711 36.4697 44.5304C36.329 44.3898 36.25 44.199 36.25 44.0001C36.25 43.8012 36.329 43.6104 36.4697 43.4698C36.6103 43.3291 36.8011 43.2501 37 43.2501H51C51.1989 43.2501 51.3893 43.3294 51.53 43.4701C51.6705 43.6107 51.7493 43.8013 51.7493 44.0001C51.7493 44.1988 51.6705 44.3895 51.53 44.5301C51.3893 44.6707 51.1989 44.7501 51 44.7501Z" fill="currentColor"/></svg>';
        const leftIcon = leftIconToggle?.checked
            ? '<span class="btn-arrow-flip">' + ARROW + '</span>' : '';
        const rightIcon = rightIconToggle?.checked ? ARROW : '';
        const counter = counterToggle?.checked ? ' (3)' : '';

        demoButton.innerHTML =
            leftIcon + '<span>Button' + counter + '</span>' + rightIcon;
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


document.querySelectorAll('.swatch, .main-color-card').forEach(s => {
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


// ==========================================
// SIDEBAR NAV
// Сворачивание групп меню по клику на заголовок
// ==========================================

document.querySelectorAll('.sidebar .nav-heading').forEach(heading => {
    heading.addEventListener('click', () => {
        const collapsed = heading.classList.toggle('collapsed');

        let el = heading.nextElementSibling;
        while (el && !el.classList.contains('nav-heading')) {
            el.classList.toggle('nav-hidden', collapsed);
            el = el.nextElementSibling;
        }
    });
});



// ==========================================
// SIDEBAR SEARCH
// Фильтрация пунктов бокового меню по тексту
// ==========================================

const sidebarSearch = document.querySelector('.sidebar .search input');

if (sidebarSearch) {
    const navLinks = Array.from(document.querySelectorAll('.sidebar .nav-link'));
    const navGroups = Array.from(document.querySelectorAll('.sidebar .nav-group'));

    function applyFilter() {
        const query = sidebarSearch.value.trim().toLowerCase();

        if (!query) {
            // Сброс: показать все меню
            document.querySelectorAll('.sidebar .nav-hidden')
                .forEach(el => el.classList.remove('nav-hidden'));
            return;
        }

        // Раскрываем свернутые группы, чтобы результаты были видны
        document.querySelectorAll('.sidebar .nav-heading.collapsed')
            .forEach(h => h.classList.remove('collapsed'));
        document.querySelectorAll('.sidebar .nav-sub.nav-hidden, .sidebar .nav-sub .nav-heading.nav-hidden')
            .forEach(el => el.classList.remove('nav-hidden'));

        // Скрываем пункты, не подходящие под запрос
        navLinks.forEach(link => {
            const match = link.textContent.trim().toLowerCase().includes(query);
            link.classList.toggle('nav-hidden', !match);
        });

        // Скрываем заголовки, под которыми не осталось видимых пунктов
        document.querySelectorAll('.sidebar .nav-heading').forEach(heading => {
            let hasVisible = false;
            let el = heading.nextElementSibling;
            while (el && !el.classList.contains('nav-heading')) {
                if (el.classList.contains('nav-link') && !el.classList.contains('nav-hidden')) {
                    hasVisible = true;
                    break;
                }
                if (el.querySelector('.nav-link:not(.nav-hidden)')) {
                    hasVisible = true;
                    break;
                }
                el = el.nextElementSibling;
            }
            heading.classList.toggle('nav-hidden', !hasVisible);
        });

        // Скрываем группы целиком, если в них ничего не найдено
        navGroups.forEach(group => {
            const hasVisible = group.querySelector('.nav-link:not(.nav-hidden)');
            group.classList.toggle('nav-hidden', !hasVisible);
        });
    }

    sidebarSearch.addEventListener('input', applyFilter);

    // Enter — переход по первому найденному пункту
    sidebarSearch.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            const first = document.querySelector('.sidebar .nav-link:not(.nav-hidden)');
            if (first) first.click();
        }
    });
}



// ==========================================
// PRIMARY ORB STRETCH
// Деформация фиолетового блоба мышкой:
// тяга вправо/влево меняет ширину,
// вверх/вниз — высоту
// ==========================================

document.querySelectorAll('.orb').forEach(orb => {
    let stretching = false;
    let startX = 0;
    let startY = 0;
    let startW = 0;
    let startH = 0;

    orb.addEventListener('pointerdown', event => {
        stretching = true;
        orb.setPointerCapture(event.pointerId);
        startX = event.clientX;
        startY = event.clientY;
        startW = orb.offsetWidth;
        startH = orb.offsetHeight;
        orb.style.cursor = 'grabbing';
        event.preventDefault();
    });

    orb.addEventListener('pointermove', event => {
        if (!stretching) return;

        const container = orb.parentElement;
        const maxW = container.clientWidth;
        const maxH = container.clientHeight;

        // Тянем от центра, поэтому смещение умножаем на 2
        const newW = Math.min(maxW, Math.max(60, startW + (event.clientX - startX) * 2));
        const newH = Math.min(maxH, Math.max(60, startH + (event.clientY - startY) * 2));

        orb.style.width = newW + 'px';
        orb.style.height = newH + 'px';
    });

    ['pointerup', 'pointercancel'].forEach(type => {
        orb.addEventListener(type, () => {
            stretching = false;
            orb.style.cursor = '';
        });
    });
});


// ==========================================
// BUTTON ICONS MATRIX
// Матрица кнопок-иконок: варианты x размеры x состояния
// Работает на страницах icons.html и buttons.html
// ==========================================

(function () {
    const matrix = document.getElementById('buttonIconsMatrix');
    if (!matrix) return;

    // Звездочка из пака иконок (Feedback 7)
    const STAR_VIEWBOX = '192 744 24 24';
    const STAR_D = 'M209.2 764.75C209.078 764.75 208.958 764.719 208.85 764.66L204 762.11L199.15 764.66C199.027 764.726 198.888 764.757 198.748 764.748C198.608 764.739 198.474 764.691 198.36 764.61C198.246 764.527 198.158 764.413 198.105 764.283C198.052 764.152 198.037 764.009 198.06 763.87L199 758.47L195.06 754.65C194.961 754.551 194.892 754.427 194.861 754.291C194.829 754.155 194.836 754.013 194.88 753.88C194.922 753.747 195.001 753.629 195.107 753.539C195.213 753.449 195.342 753.39 195.48 753.37L200.9 752.58L203.33 747.67C203.399 747.554 203.498 747.458 203.615 747.391C203.732 747.325 203.865 747.29 204 747.29C204.135 747.29 204.268 747.325 204.386 747.391C204.503 747.458 204.601 747.554 204.67 747.67L207.1 752.58L212.52 753.37C212.658 753.39 212.788 753.449 212.894 753.539C213 753.629 213.078 753.747 213.12 753.88C213.165 754.013 213.172 754.155 213.14 754.291C213.108 754.427 213.039 754.551 212.94 754.65L209 758.47L209.93 763.87C209.954 764.009 209.938 764.152 209.885 764.283C209.832 764.413 209.744 764.527 209.63 764.61C209.503 764.697 209.354 764.746 209.2 764.75ZM204 760.52C204.121 760.522 204.241 760.549 204.35 760.6L208.2 762.6L207.47 758.31C207.45 758.19 207.459 758.067 207.496 757.95C207.532 757.834 207.595 757.728 207.68 757.64L210.8 754.64L206.49 754C206.371 753.981 206.258 753.934 206.161 753.863C206.063 753.792 205.984 753.698 205.93 753.59L204 749.69L202.07 753.6C202.016 753.708 201.937 753.802 201.84 753.873C201.742 753.944 201.629 753.991 201.51 754.01L197.2 754.64L200.32 757.64C200.405 757.728 200.468 757.834 200.505 757.95C200.541 758.067 200.55 758.19 200.53 758.31L199.8 762.63L203.65 760.63C203.758 760.568 203.877 760.531 204 760.52Z';

    const variants = [
        { name: 'Primary', cls: 'ib-primary' },
        { name: 'Secondary', cls: 'ib-secondary' },
        { name: 'Accent', cls: 'ib-accent' },
        { name: 'Link', cls: 'ib-link' },
        { name: 'Outline', cls: 'ib-outline' }
    ];

    const sizes = [
        { name: 'Large', cls: 'ib-l' },
        { name: 'Medium', cls: 'ib-m' },
        { name: 'Small', cls: 'ib-s' }
    ];

    const states = [
        { name: 'Default', cls: '' },
        { name: 'Hover', cls: 'is-hover' },
        { name: 'Active', cls: 'is-active' },
        { name: 'Disabled', cls: 'is-disabled' },
        { name: 'Focus', cls: 'is-focus' }
    ];

    function starSvg() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', STAR_VIEWBOX);
        svg.setAttribute('fill', 'none');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', STAR_D);
        path.setAttribute('fill', 'currentColor');
        svg.appendChild(path);
        return svg;
    }

    matrix.appendChild(document.createElement('span'));
    states.forEach(state => {
        const head = document.createElement('span');
        head.className = 'ib-col-name';
        head.textContent = state.name;
        matrix.appendChild(head);
    });

    variants.forEach(variant => {
        const title = document.createElement('div');
        title.className = 'ib-variant-name';
        title.textContent = variant.name;
        matrix.appendChild(title);

        sizes.forEach(size => {
            const label = document.createElement('span');
            label.className = 'ib-row-name';
            label.textContent = size.name;
            matrix.appendChild(label);

            states.forEach(state => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = ['icon-btn', variant.cls, size.cls, state.cls].join(' ').trim();
                btn.title = `${variant.name} / ${size.name} / ${state.name}`;
                if (state.cls === 'is-disabled') btn.disabled = true;
                btn.appendChild(starSvg());
                matrix.appendChild(btn);
            });
        });
    });
})();
