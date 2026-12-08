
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
            // Сброс: показать всё меню
            document.querySelectorAll('.sidebar .nav-hidden')
                .forEach(el => el.classList.remove('nav-hidden'));
            return;
        }

        // Раскрываем свёрнутые группы, чтобы результаты были видны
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
