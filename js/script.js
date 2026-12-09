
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
            'style-outline', 
            'style-secondary',
            'style-accent',
            'style-link',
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
        if (style !== 'primary') {
            demoButton.classList.add(`style-${style}`);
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
// ICON BUTTON PLAYGROUND
// Работает только на странице buttons.html
// ==========================================

const demoIconButton = document.getElementById('demoIconButton');

if (demoIconButton) {
    const ibStateSelect = document.getElementById('ibStateSelect');
    const ibSizeSelect = document.getElementById('ibSizeSelect');
    const ibVariantSelect = document.getElementById('ibVariantSelect');

    function updateIconButton() {
        const state = ibStateSelect?.value || 'default';
        const size = ibSizeSelect?.value || 'ib-l';
        const variant = ibVariantSelect?.value || 'ib-primary';

        demoIconButton.className = ['icon-btn', variant, size]
            .concat(state !== 'default' ? [`is-${state}`] : [])
            .join(' ');

        demoIconButton.disabled = state === 'disabled';
    }

    [ibStateSelect, ibSizeSelect, ibVariantSelect].forEach(control => {
        control?.addEventListener('change', updateIconButton);
    });

    updateIconButton();
}


// ==========================================
// SMOOTH PAGE TRANSITIONS
// Мягкое затухание при переходе между страницами
// ==========================================

document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href');
    const isInternal = href && /\.html(#.*)?$/.test(href) && link.target !== '_blank';
    if (!isInternal || event.metaKey || event.ctrlKey || event.shiftKey) return;

    const current = location.pathname.split('/').pop();
    if (href === current) return;

    event.preventDefault();
    document.body.classList.add('page-leave');
    setTimeout(() => { location.href = href; }, 240);
});

window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leave');
});


// ==========================================
// LIQUID GRADIENT
// Градиент на странице Colors следует за курсором
// ==========================================

(function () {
    const el = document.getElementById('liquidGradient');
    if (!el) return;

    let target = { x: 35, y: 35 };
    let current = { x: 35, y: 35 };

    el.addEventListener('pointermove', event => {
        const rect = el.getBoundingClientRect();
        target.x = ((event.clientX - rect.left) / rect.width) * 100;
        target.y = ((event.clientY - rect.top) / rect.height) * 100;
    });

    el.addEventListener('pointerleave', () => {
        target = { x: 35, y: 35 };
    });

    function tick() {
        current.x += (target.x - current.x) * 0.08;
        current.y += (target.y - current.y) * 0.08;
        el.style.setProperty('--mx', current.x + '%');
        el.style.setProperty('--my', current.y + '%');
        el.style.setProperty('--mx2', (100 - current.x) + '%');
        el.style.setProperty('--my2', (100 - current.y) + '%');
        requestAnimationFrame(tick);
    }

    tick();
})();


// ==========================================
// LIQUID DROP
// Частица, которую можно вытянуть и таскать по блоку
// ==========================================

(function () {
    const drop = document.getElementById('liquidDrop');
    if (!drop) return;

    const area = drop.parentElement;
    let dragging = false;
    let last = { x: 0, y: 0 };

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    drop.addEventListener('pointerdown', event => {
        dragging = true;
        drop.classList.add('dragging');
        drop.setPointerCapture(event.pointerId);
        last = { x: event.clientX, y: event.clientY };
        event.preventDefault();
    });

    drop.addEventListener('pointermove', event => {
        if (!dragging) return;

        const areaRect = area.getBoundingClientRect();
        const rect = drop.getBoundingClientRect();

        let left = rect.left - areaRect.left + (event.clientX - last.x);
        let top = rect.top - areaRect.top + (event.clientY - last.y);

        left = clamp(left, 0, areaRect.width - rect.width);
        top = clamp(top, 0, areaRect.height - rect.height);

        drop.style.left = left + 'px';
        drop.style.top = top + 'px';

        // Растяжение по направлению движения — эффект вытянутой частицы
        const dx = event.clientX - last.x;
        const dy = event.clientY - last.y;
        const speed = Math.hypot(dx, dy);
        const stretch = Math.min(0.55, speed / 60);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;

        drop.style.transform = `rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.45})`;
        last = { x: event.clientX, y: event.clientY };
    });

    ['pointerup', 'pointercancel'].forEach(type => {
        drop.addEventListener(type, () => {
            dragging = false;
            drop.classList.remove('dragging');
            drop.style.transform = '';
        });
    });
})();


// ==========================================
// LIQUID DROP — заменяет курсор над градиентом
// ==========================================

(function () {
    const drop = document.getElementById('liquidDrop');
    const gradient = document.getElementById('liquidGradient');
    if (!drop || !gradient) return;

    const area = drop.parentElement;
    let last = null;

    gradient.addEventListener('pointerenter', () => {
        drop.classList.add('visible');
        last = null;
    });

    gradient.addEventListener('pointerleave', () => {
        drop.classList.remove('visible');
        drop.style.transform = '';
    });

    gradient.addEventListener('pointermove', event => {
        const areaRect = area.getBoundingClientRect();
        const rect = drop.getBoundingClientRect();

        const x = event.clientX - areaRect.left - rect.width / 2;
        const y = event.clientY - areaRect.top - rect.height / 2;

        drop.style.left = x + 'px';
        drop.style.top = y + 'px';

        if (last) {
            const dx = event.clientX - last.x;
            const dy = event.clientY - last.y;
            const speed = Math.hypot(dx, dy);
            const stretch = Math.min(0.5, speed / 70);
            const angle = Math.atan2(dy, dx) * 180 / Math.PI;
            drop.style.transform = `rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.4})`;
        }

        last = { x: event.clientX, y: event.clientY };
    });
})();
