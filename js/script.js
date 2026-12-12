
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




/* =========================================
   SWITCHES PLAYGROUND
========================================= */

const switchPreview = document.getElementById('switchPreview');
const switchType = document.getElementById('switchType');
const switchState = document.getElementById('switchState');
const switchLabel = document.getElementById('switchLabel');

if (
    switchPreview &&
    switchType &&
    switchState &&
    switchLabel
) {
    // SVG галочки из иконки пользователя
    const CHECK_ICON = `
        <svg class="checkbox-icon"
             viewBox="711.8781433105469 0.06474828720092773 24 24"
             fill="none"
             xmlns="http://www.w3.org/2000/svg">
            <path d="M721 18.2501C720.899 18.2467 720.8 18.2228 720.709 18.1798C720.618 18.1368 720.537 18.0757 720.47 18.0001L715.47 13.0001C715.375 12.9383 715.295 12.8556 715.236 12.7584C715.177 12.6611 715.141 12.5517 715.131 12.4386C715.121 12.3254 715.136 12.2114 715.177 12.1052C715.217 11.9989 715.281 11.9032 715.363 11.8252C715.446 11.7473 715.545 11.6891 715.654 11.6551C715.762 11.6211 715.877 11.6122 715.989 11.6291C716.101 11.6459 716.209 11.6881 716.302 11.7523C716.396 11.8166 716.474 11.9013 716.53 12.0001L721 16.4401L731.47 6.00009C731.611 5.9087 731.778 5.86728 731.946 5.88247C732.113 5.89765 732.27 5.96857 732.393 6.08385C732.515 6.19913 732.595 6.3521 732.62 6.51823C732.645 6.68437 732.613 6.85405 732.53 7.00009L721.53 18.0001C721.463 18.0757 721.382 18.1368 721.291 18.1798C721.2 18.2228 721.101 18.2467 721 18.2501Z"
                  fill="currentColor"/>
        </svg>
    `;

    // SVG внутреннего круга радиокнопки
    const RADIO_ICON = `
        <svg class="radio-icon"
             viewBox="0 0 16 16"
             fill="none"
             xmlns="http://www.w3.org/2000/svg">
            <circle cx="8" cy="8" r="6" fill="currentColor"/>
        </svg>
    `;

    function updateSwitchPreview() {
        const type = switchType.value;
        const state = switchState.value;
        const labelType = switchLabel.value;

        // Очищаем предыдущий предпросмотр
        switchPreview.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = 'switch-preview-item';

        const label = document.createElement('label');
        label.className = 'switch-control';

        // Тип компонента
        label.classList.add(type);

        // Состояние
        if (state !== 'default') {
            label.classList.add(`is-${state}`);
        }

        // Наличие текста
        if (labelType === 'with') {
            label.classList.add('with-text');
        }

        // Input
        const input = document.createElement('input');
        input.type = type === 'radio' ? 'radio' : 'checkbox';

        if (type === 'radio') {
            input.addEventListener('mousedown', function () {
                this.dataset.wasChecked = String(this.checked);
            });

            input.addEventListener('click', function () {
                if (this.dataset.wasChecked === 'true') {
                    this.checked = false;
                }
            });
        }
        input.checked = false;
        input.disabled = state === 'disabled';

        // Визуальная часть компонента
        const visual = document.createElement('span');

        if (type === 'toggle') {
            visual.className = 'toggle-track';

        } else if (type === 'checkbox') {
            visual.className = 'checkbox-box';
            visual.innerHTML = CHECK_ICON;

        } else {
            visual.className = 'radio-circle';
            visual.innerHTML = RADIO_ICON;
        }

        label.append(input, visual);
        if (type === 'radio') {
            label.addEventListener('click', function (event) {
                event.preventDefault();

                input.checked = !input.checked;
            });
        }

        // Добавляем текст только если он предусмотрен настройкой
        if (labelType !== 'none') {
            const description = document.createElement('span');
            description.className = 'switch-description';

            const title = document.createElement('span');
            title.textContent =
                type === 'toggle' ? 'Toggle' :
                type === 'checkbox' ? 'Checkbox' :
                'Radiobutton';

            description.append(title);

            // Дополнительный текст
            if (labelType === 'with') {
                const subtitle = document.createElement('small');
                subtitle.textContent = 'Дополнительная информация';
                description.append(subtitle);
            }

            label.append(description);
        }

    

        wrapper.append(label);
        switchPreview.append(wrapper);
    }

    // Обновление при изменении настроек
    [
        switchType,
        switchState,
        switchLabel
    ].forEach(control => {
        control.addEventListener('change', updateSwitchPreview);
    });

    updateSwitchPreview();
}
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

/* =========================================
   CHIPS PLAYGROUND
========================================= */

const CHIP_CLOSE_ICON =
  '<svg class="chip-close" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">' +
  '<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

function createChip({ type, close, size, state }) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `chip chip-${type} chip-${size}`;
    if (state !== 'default') chip.classList.add(`is-${state}`);
    chip.disabled = state === 'disabled';
    chip.innerHTML = '<span>chips</span>' + (close === 'with' ? CHIP_CLOSE_ICON : '');
    return chip;
}

const chipPreview = document.getElementById('chipPreview');

if (chipPreview) {
    const chipType = document.getElementById('chipType');
    const chipClose = document.getElementById('chipClose');
    const chipSize = document.getElementById('chipSize');
    const chipState = document.getElementById('chipState');

    function updateChipPreview() {
        chipPreview.innerHTML = '';
        chipPreview.append(createChip({
            type: chipType.value,
            close: chipClose.checked ? 'with' : 'without',
            size: chipSize.value,
            state: chipState.value
        }));
    }

    [chipType, chipSize, chipState, chipClose].forEach(c =>
    c.addEventListener('change', updateChipPreview)
    );
    updateChipPreview();

    // Матрица всех вариантов
    const matrix = document.getElementById('chipMatrix');
    if (matrix) {
        matrix.classList.add('chips-matrix');
        const states = ['default', 'hover', 'disabled', 'focus'];
        const sizes = [['l', 'Large'], ['m', 'Medium'], ['s', 'Small']];
        const groups = [
            ['off', 'without', 'Type off without close'],
            ['off', 'with', 'Type off with close'],
            ['on', 'without', 'Type on without close'],
            ['on', 'with', 'Type on with close']
        ];

        matrix.append(document.createElement('span'));
        states.forEach(s => {
            const h = document.createElement('span');
            h.className = 'm-head';
            h.textContent = s[0].toUpperCase() + s.slice(1);
            matrix.append(h);
        });

        groups.forEach(([type, close, title]) => {
            const g = document.createElement('span');
            g.className = 'm-group';
            g.textContent = title;
            matrix.append(g, ...states.map(() => document.createElement('span')));

            sizes.forEach(([size, sizeName]) => {
                const row = document.createElement('span');
                row.className = 'm-row';
                row.textContent = sizeName;
                matrix.append(row);
                states.forEach(state => {
                    const cell = document.createElement('span');
                    cell.className = 'm-cell';
                    cell.append(createChip({ type, close, size, state }));
                    matrix.append(cell);
                });
            });
        });
    }
}


/* =========================================
   BADGES PLAYGROUND
========================================= */

const BADGE_STAR_ICON =
  '<svg class="badge-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">' +
  '<path d="M8 2.2l1.8 3.7 4 .5-2.9 2.8.7 4L8 11.3 4.4 13.2l.7-4L2.2 6.4l4-.5L8 2.2z" ' +
  'stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>';

function createBadge({ style, theme, content, size }) {
    const badge = document.createElement('span');
    badge.className = `badge badge-${style} badge-${theme} badge-${size}`;
    if (content === 'icon') {
        badge.classList.add('badge-only-icon');
        badge.innerHTML = BADGE_STAR_ICON;
    } else {
        badge.innerHTML = BADGE_STAR_ICON + '<span>Badges</span>';
    }
    return badge;
}

const badgePreview = document.getElementById('badgePreview');

if (badgePreview) {
    const badgeStyle = document.getElementById('badgeStyle');
    const badgeTheme = document.getElementById('badgeTheme');
    const badgeContent = document.getElementById('badgeContent');
    const badgeSize = document.getElementById('badgeSize');

    function updateBadgePreview() {
        badgePreview.innerHTML = '';
        badgePreview.append(createBadge({
            style: badgeStyle.value,
            theme: badgeTheme.value,
            content: badgeContent.value,
            size: badgeSize.value
        }));
    }

    [badgeStyle, badgeTheme, badgeContent, badgeSize].forEach(c => c.addEventListener('change', updateBadgePreview));
    updateBadgePreview();

    // Матрица всех вариантов
    const matrix = document.getElementById('badgeMatrix');
    if (matrix) {
        matrix.classList.add('badges-matrix');
        const cols = [['text', 'light', 'Text · Light'], ['text', 'dark', 'Text · Dark'],
                      ['icon', 'light', 'Icon · Light'], ['icon', 'dark', 'Icon · Dark']];
        const styles = ['default', 'primary', 'secondary', 'yellow', 'red', 'green'];
        const sizes = [['l', 'Large'], ['s', 'Small']];

        matrix.append(document.createElement('span'));
        cols.forEach(c => {
            const h = document.createElement('span');
            h.className = 'm-head';
            h.textContent = c[2];
            matrix.append(h);
        });

        styles.forEach(style => {
            const g = document.createElement('span');
            g.className = 'm-group';
            g.textContent = style[0].toUpperCase() + style.slice(1);
            matrix.append(g, ...cols.map(() => document.createElement('span')));

            sizes.forEach(([size, sizeName]) => {
                const row = document.createElement('span');
                row.className = 'm-row';
                row.textContent = sizeName;
                matrix.append(row);
                cols.forEach(([content, theme]) => {
                    const cell = document.createElement('span');
                    cell.className = 'm-cell';
                    cell.append(createBadge({ style, theme, content, size }));
                    matrix.append(cell);
                });
            });
        });
    }
}

// ==========================================
// INPUT PLAYGROUND
// Работает только на странице input.html
// ==========================================

(function () {
    const demo = document.getElementById('inputDemo');
    const input = document.getElementById('demoInput');
    const stateSelect = document.getElementById('inputState');
    const filledToggle = document.getElementById('inputFilledToggle');
    const labelToggle = document.getElementById('inputLabelToggle');
    const asteriskToggle = document.getElementById('inputAsteriskToggle');
    const descToggle = document.getElementById('inputDescToggle');
    const iconToggle = document.getElementById('inputIconToggle');
    const labelIconToggle = document.getElementById('inputLabelIconToggle');
    const descIconToggle = document.getElementById('inputDescIconToggle');
    if (!demo || !input) return;

    const STATES = ['st-hover', 'st-active', 'st-focus', 'st-disabled', 'st-success', 'st-error'];
    const CONTROLS = [
        stateSelect,
        filledToggle,
        labelToggle,
        asteriskToggle,
        descToggle,
        iconToggle,
        labelIconToggle,
        descIconToggle
    ];

    function update() {
        demo.classList.remove(...STATES);
        input.value = filledToggle?.checked ? 'Text' : '';

        const state = stateSelect?.value || 'default';
        if (state !== 'default') demo.classList.add(`st-${state}`);

        input.disabled = state === 'disabled';

        document.getElementById('inputLabelRow').style.display =
            labelToggle?.checked ? '' : 'none';
        document.getElementById('inputAsterisk').style.display =
            asteriskToggle?.checked ? '' : 'none';
        document.getElementById('inputDescRow').style.display =
            descToggle?.checked ? '' : 'none';
        document.getElementById('inputStar').style.display =
            iconToggle?.checked ? '' : 'none';
        document.getElementById('inputLabelIcon').style.display =
            labelIconToggle?.checked ? '' : 'none';
        document.getElementById('inputDescIcon').style.display =
            descIconToggle?.checked ? '' : 'none';
    }

    CONTROLS.forEach(control => {
        control?.addEventListener('change', update);
    });

    update();
})();


// ==========================================
// TEXT AREA PLAYGROUND
// Работает только на странице textarea.html
// ==========================================

(function () {
    const demo = document.getElementById('taDemo');
    const area = document.getElementById('demoTa');
    const stateSelect = document.getElementById('taState');
    if (!demo || !area) return;

    const STATES = ['st-hover', 'st-active', 'st-focus', 'st-disabled', 'st-error'];

    function update() {
        demo.classList.remove(...STATES);

        const state = stateSelect?.value || 'default';
        if (state !== 'default') demo.classList.add(`st-${state}`);

        area.disabled = state === 'disabled';
    }

    stateSelect?.addEventListener('change', update);

    update();
})();
