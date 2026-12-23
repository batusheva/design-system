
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
// Работает только на странице colors.html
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

document.querySelectorAll('.orb:not(.orb-pink)').forEach(orb => {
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

        // Растяжение свободное: на сетку не влияет, текст не двигает
        const maxW = 520;
        const maxH = 520;

        // Тянем от центра, поэтому смещение умножаем на 2
        const newW = Math.min(maxW, Math.max(60, startW + (event.clientX - startX) * 2));
        const newH = Math.min(maxH, Math.max(60, startH + (event.clientY - startY) * 2));

        orb.style.width = newW + 'px';
        orb.style.height = newH + 'px';
        orb.style.marginLeft = (-newW / 2) + 'px';
        orb.style.marginTop = (-newH / 2) + 'px';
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
const switchSize = document.getElementById('switchSize');

if (
    switchPreview &&
    switchType &&
    switchState &&
    switchLabel &&
    switchSize
) {
    // SVG галочки из иконки пользователя
    const CHECK_ICON = `
        <svg class="checkbox-icon"
             viewBox="711.8781433105469 0.06474828720092773 24 24"
             fill="none"
             xmlns="http://www.w3.org/2000/svg">
            <path d="M721 18.2501C720.899 18.2467 720.8 18.2228 720.709 18.1798C720.618 18.1368 720.537 18.0757 720.47 18.0001L715.47 13.0001C715.375 12.9383 715.295 12.8556 715.236 12.7584C715.177 12.6611 715.141 12.5517 715.131 12.4386C715.121 12.3254 715.136 12.2114 715.177 12.1052C715.217 11.9989 715.281 11.9032 715.363 11.8252C715.446 11.7473 715.545 11.6891 715.654 11.6551C715.762 11.6211 715.877 11.6122 715.989 11.6291C716.101 11.6459 716.209 11.6881 716.302 11.7523C716.396 11.8166 716.474 11.9013 716.53 12.0001L721 16.4401L731.47 6.00009C731.611 5.9087 731.778 5.86728 731.946 5.88247C732.113 5.89765 732.27 5.96857 732.393 6.08385C732.515 6.19913 732.595 6.3521 732.62 6.51823C732.645 6.68437 732.613 6.85405 732.53 7.00009L721.53 18.0001C721.463 18.0757 721.382 18.1368 721.291 18.1798C721.2 18.2228 721.101 18.2467 721 18.2501Z"
                  fill="currentColor" stroke="currentColor" stroke-width="0.8" paint-order="stroke"/>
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
        const size = switchSize.value;

        // Очищаем предыдущий предпросмотр
        switchPreview.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = 'switch-preview-item';

        const label = document.createElement('label');
        label.className = 'switch-control';
        label.classList.add(`size-${size}`);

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
    switchLabel,
    switchSize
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
    const chipSelected = document.getElementById('chipSelected');
    const chipClose = document.getElementById('chipClose');
    const chipSize = document.getElementById('chipSize');
    const chipState = document.getElementById('chipState');

    function updateChipPreview() {
        chipPreview.innerHTML = '';
        chipPreview.append(createChip({
            type: chipSelected.checked ? 'on' : 'off',
            close: chipClose.checked ? 'with' : 'without',
            size: chipSize.value,
            state: chipState.value
        }));
    }

    [chipSelected, chipSize, chipState, chipClose].forEach(c =>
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

    const badge = createBadge({
        style: badgeStyle.value,
        theme: badgeTheme.value,
        content: badgeContent.value,
        size: badgeSize.value
    });

    badgePreview.append(badge);

    console.clear();
    console.log('%cBadge HTML:', 'color: #8077E0; font-weight: bold;');
    console.log(badge.outerHTML);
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
    const sizeSelect = document.getElementById('inputSize');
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
        sizeSelect,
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
        const showAsterisk = asteriskToggle?.checked;
input.value = filledToggle?.checked
    ? `Text${showAsterisk ? ' *' : ''}`
    : '';
input.placeholder = `Text${showAsterisk ? ' *' : ''}`;

        const state = stateSelect?.value || 'default';
        const size = sizeSelect?.value || 'l';
        demo.classList.toggle('field-m', size === 'm');
        if (state !== 'default') demo.classList.add(`st-${state}`);

        input.disabled = state === 'disabled';

        document.getElementById('inputLabelRow').style.display =
            labelToggle?.checked ? '' : 'none';
        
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


/* =========================================
   SELECT PLAYGROUND
========================================= */

const SEL_ICONS = {
    search: '<svg class="select-icon" viewBox="838.7699584960938 -1.2300066947937012 24 24" fill="none"><path d="M850.77 18.3C849.281 18.3 847.825 17.8584 846.587 17.031C845.348 16.2036 844.383 15.0275 843.813 13.6516C843.243 12.2757 843.094 10.7616 843.385 9.30096C843.675 7.84029 844.393 6.49857 845.446 5.44548C846.499 4.39239 847.841 3.67523 849.301 3.38468C850.762 3.09413 852.276 3.24325 853.652 3.81318C855.028 4.38311 856.204 5.34825 857.031 6.58655C857.859 7.82485 858.3 9.2807 858.3 10.77C858.3 11.7588 858.105 12.738 857.727 13.6516C857.349 14.5652 856.794 15.3953 856.095 16.0945C855.396 16.7937 854.565 17.3484 853.652 17.7268C852.738 18.1052 851.759 18.3 850.77 18.3ZM850.77 4.74999C849.584 4.74999 848.424 5.10189 847.437 5.76118C846.45 6.42046 845.681 7.35754 845.227 8.45389C844.773 9.55025 844.654 10.7566 844.886 11.9205C845.117 13.0844 845.688 14.1535 846.528 14.9926C847.367 15.8317 848.436 16.4032 849.6 16.6347C850.764 16.8662 851.97 16.7474 853.066 16.2933C854.163 15.8391 855.1 15.0701 855.759 14.0834C856.418 13.0967 856.77 11.9367 856.77 10.75C856.77 9.15869 856.138 7.63257 855.013 6.50735C853.888 5.38213 852.362 4.74999 850.77 4.74999Z" fill="currentColor"></path><path d="M860 20.75C859.902 20.7505 859.804 20.7312 859.713 20.6935C859.622 20.6557 859.539 20.6001 859.47 20.53L855.34 16.4C855.208 16.2578 855.136 16.0698 855.139 15.8755C855.142 15.6812 855.221 15.4958 855.359 15.3584C855.496 15.221 855.681 15.1422 855.876 15.1388C856.07 15.1354 856.258 15.2075 856.4 15.34L860.53 19.47C860.671 19.6106 860.75 19.8012 860.75 20C860.75 20.1987 860.671 20.3894 860.53 20.53C860.461 20.6001 860.378 20.6557 860.287 20.6935C860.196 20.7312 860.099 20.7505 860 20.75Z" fill="currentColor"></path></svg>',
    down: '<svg class="select-chevron down" viewBox="191.98370361328125 0.0532994270324707 24 24" fill="none"><path d="M204 15.2499C203.902 15.2504 203.804 15.2312 203.713 15.1934C203.622 15.1556 203.539 15.1 203.47 15.0299L198.47 10.0299C198.37 9.88402 198.325 9.70759 198.343 9.53175C198.361 9.35592 198.44 9.19196 198.567 9.0688C198.693 8.94565 198.86 8.8712 199.036 8.8586C199.212 8.846 199.387 8.89604 199.53 8.99992L204 13.4399L208.47 8.99992C208.611 8.90853 208.779 8.8671 208.946 8.88229C209.113 8.89748 209.271 8.9684 209.393 9.08368C209.515 9.19896 209.595 9.35192 209.62 9.51806C209.645 9.68419 209.613 9.85388 209.53 9.99992L204.53 14.9999C204.464 15.0755 204.382 15.1366 204.291 15.1796C204.2 15.2226 204.101 15.2465 204 15.2499Z" fill="currentColor"></path></svg>',
    up: '<svg class="select-chevron up" viewBox="160.06035614013672 0.015824317932128906 24 24" fill="none"><path d="M177 15.2501C176.902 15.2506 176.804 15.2313 176.713 15.1936C176.622 15.1558 176.539 15.1002 176.47 15.0301L172 10.5601L167.53 15.0001C167.389 15.0915 167.222 15.1329 167.054 15.1177C166.887 15.1025 166.73 15.0316 166.607 14.9163C166.485 14.8011 166.405 14.6481 166.38 14.482C166.355 14.3158 166.387 14.1461 166.47 14.0001L171.47 9.0001C171.611 8.85965 171.801 8.78076 172 8.78076C172.199 8.78076 172.389 8.85965 172.53 9.0001L177.53 14.0001C177.671 14.1407 177.749 14.3314 177.749 14.5301C177.749 14.7289 177.671 14.9195 177.53 15.0601C177.385 15.1908 177.195 15.2591 177 15.2501Z" fill="currentColor"></path></svg>',
    check: '<svg viewBox="711.8781433105469 0.06474828720092773 24 24" fill="none"><path d="M721 18.2501C720.899 18.2467 720.8 18.2228 720.709 18.1798C720.618 18.1368 720.537 18.0757 720.47 18.0001L715.47 13.0001C715.375 12.9383 715.295 12.8556 715.236 12.7584C715.177 12.6611 715.141 12.5517 715.131 12.4386C715.121 12.3254 715.136 12.2114 715.177 12.1052C715.217 11.9989 715.281 11.9032 715.363 11.8252C715.446 11.7473 715.545 11.6891 715.654 11.6551C715.762 11.6211 715.877 11.6122 715.989 11.6291C716.101 11.6459 716.209 11.6881 716.302 11.7523C716.396 11.8166 716.474 11.9013 716.53 12.0001L721 16.4401L731.47 6.00009C731.611 5.9087 731.778 5.86728 731.946 5.88247C732.113 5.89765 732.27 5.96857 732.393 6.08385C732.515 6.19913 732.595 6.3521 732.62 6.51823C732.645 6.68437 732.613 6.85405 732.53 7.00009L721.53 18.0001C721.463 18.0757 721.382 18.1368 721.291 18.1798C721.2 18.2228 721.101 18.2467 721 18.2501Z" fill="currentColor"></path></svg>',
    x: '<svg class="chip-close" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg>'
};

const SELECT_OPTIONS = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

function createSelect({ state = 'default', filled = false, size = 'm' } = {}) {
    const selected = new Set(filled ? SELECT_OPTIONS.map((_, i) => i) : []);

    const root = document.createElement('div');
    root.className = `select select-${size}`;
    if (['hover', 'focus', 'active', 'error', 'expanded', 'disabled'].includes(state)) {
        root.classList.add(`is-${state}`);
    }
    const disabled = state === 'disabled';

    const field = document.createElement('div');
    field.className = 'select-field';
    field.setAttribute('role', 'combobox');
    field.setAttribute('aria-haspopup', 'listbox');
    field.tabIndex = disabled ? -1 : 0;
    field.innerHTML =
        SEL_ICONS.search +
        '<span class="select-value"></span>' +
        '<button type="button" class="chip chip-off chip-s select-badge" tabindex="-1" aria-label="Clear" hidden>' +
        '<span class="badge-count"></span>' + SEL_ICONS.x + '</button>' +
        SEL_ICONS.down + SEL_ICONS.up;

    const menu = document.createElement('ul');
    menu.className = 'select-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-multiselectable', 'true');

    const valueEl = field.querySelector('.select-value');
    const badgeEl = field.querySelector('.select-badge');
    const countEl = field.querySelector('.badge-count');

    function render() {
        const items = [...selected].sort();
        root.classList.toggle('is-filled', items.length > 0);
        valueEl.textContent = items.length ? SELECT_OPTIONS[items[0]] : 'Placeholder';
        badgeEl.hidden = items.length < 2 || disabled;
        countEl.textContent = '+' + (items.length - 1);
        menu.querySelectorAll('.select-option').forEach((li, i) => {
            li.classList.toggle('is-selected', selected.has(i));
            li.setAttribute('aria-selected', selected.has(i));
        });
        field.setAttribute('aria-expanded', root.classList.contains('is-expanded'));
    }

    SELECT_OPTIONS.forEach((label, i) => {
        const li = document.createElement('li');
        li.className = 'select-option';
        li.setAttribute('role', 'option');
        li.innerHTML = '<span class="select-check">' + SEL_ICONS.check + '</span><span>' + label + '</span>';
        li.addEventListener('click', () => {
            selected.has(i) ? selected.delete(i) : selected.add(i);
            render();
        });
        menu.append(li);
    });

    if (!disabled) {
        const toggle = () => {
            root.classList.remove('is-hover', 'is-focus', 'is-active');
            root.classList.toggle('is-expanded');
            render();
        };
        field.addEventListener('click', toggle);
        field.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
            if (e.key === 'Escape') { root.classList.remove('is-expanded'); render(); }
        });
        badgeEl.addEventListener('click', e => {
            e.stopPropagation();
            selected.clear();
            render();
        });
        // Демо-состояние Expanded не закрывается кликом снаружи
        // (иначе список схлопывается от любого клика по странице, в том числе по выбору State)
        if (state !== 'expanded') {
            const onOutside = e => {
                if (!root.isConnected) {
                    document.removeEventListener('click', onOutside);
                    return;
                }
                if (!root.contains(e.target) && root.classList.contains('is-expanded')) {
                    root.classList.remove('is-expanded');
                    render();
                }
            };
            document.addEventListener('click', onOutside);
        }
    }

    root.append(field, menu);
    render();
    return root;
}

const selectPreview = document.getElementById('selectPreview');

if (selectPreview) {
    const selState = document.getElementById('selectState');
    const selFilled = document.getElementById('selectFilled');
        const selSize = document.getElementById('selectSize');

    function updateSelectPreview() {
        selectPreview.innerHTML = '';
        selectPreview.append(createSelect({
    state: selState.value,
    filled: selFilled.checked,
    size: selSize.value
}));

    }
    [selState, selFilled, selSize].forEach(c => c.addEventListener('change', updateSelectPreview));
    updateSelectPreview();

    const matrix = document.getElementById('selectMatrix');
    if (matrix) {
        matrix.classList.add('select-matrix');
        const states = ['default', 'hover', 'focus', 'active', 'disabled', 'error', 'expanded'];
        matrix.append(document.createElement('span'));
        ['Not filled', 'Filled'].forEach(t => {
            const h = document.createElement('span');
            h.className = 'm-head';
            h.textContent = t;
            matrix.append(h);
        });
        states.forEach(state => {
            const row = document.createElement('span');
            row.className = 'm-row';
            row.textContent = state[0].toUpperCase() + state.slice(1);
            matrix.append(row);
            [false, true].forEach(filled => {
                const cell = document.createElement('span');
                cell.className = 'm-cell';
                cell.append(createSelect({ state, filled }));
                matrix.append(cell);
            });
        });
    }
}


/* =========================================
   NUMBER PLAYGROUND
========================================= */

const NUM_ICONS = {
    minus: '<svg viewBox="1064 0 24 24" fill="none"><path d="M1084 13H1068C1067.73 13 1067.48 12.8946 1067.29 12.7071C1067.11 12.5196 1067 12.2652 1067 12C1067 11.7348 1067.11 11.4804 1067.29 11.2929C1067.48 11.1054 1067.73 11 1068 11H1084C1084.27 11 1084.52 11.1054 1084.71 11.2929C1084.89 11.4804 1085 11.7348 1085 12C1085 12.2652 1084.89 12.5196 1084.71 12.7071C1084.52 12.8946 1084.27 13 1084 13Z" fill="currentColor"></path></svg>',
    plus: '<svg viewBox="808 0 24 24" fill="none"><path d="M820.75 11.25V5C820.75 4.80109 820.671 4.61032 820.53 4.46967C820.39 4.32902 820.199 4.25 820 4.25C819.801 4.25 819.61 4.32902 819.47 4.46967C819.329 4.61032 819.25 4.80109 819.25 5V11.25H813C812.801 11.25 812.61 11.329 812.47 11.4697C812.329 11.6103 812.25 11.8011 812.25 12C812.25 12.1989 812.329 12.3897 812.47 12.5303C812.61 12.671 812.801 12.75 813 12.75H819.25V19C819.253 19.1981 819.332 19.3874 819.473 19.5275C819.613 19.6676 819.802 19.7474 820 19.75C820.199 19.75 820.39 19.671 820.53 19.5303C820.671 19.3897 820.75 19.1989 820.75 19V12.75H827C827.199 12.75 827.39 12.671 827.53 12.5303C827.671 12.3897 827.75 12.1989 827.75 12C827.747 11.8019 827.668 11.6126 827.527 11.4725C827.387 11.3324 827.198 11.2526 827 11.25H820.75Z" fill="currentColor"></path></svg>'
};

function createNumber({ state = 'default', filled = false, size = 'l', min = 0, max = 99, step = 1 } = {}) {
    const root = document.createElement('div');
    root.className = 'number-field';
    if (size === 'm') root.classList.add('number-m');
    if (['hover', 'focus', 'active', 'disabled'].includes(state)) root.classList.add(`is-${state}`);
    const disabled = state === 'disabled';

    root.innerHTML =
        '<button type="button" class="number-btn" aria-label="Decrease">' + NUM_ICONS.minus + '</button>' +
        '<input class="number-input" type="text" inputmode="numeric" placeholder="0" aria-label="Number">' +
        '<button type="button" class="number-btn" aria-label="Increase">' + NUM_ICONS.plus + '</button>';

    const [minus, plus] = root.querySelectorAll('.number-btn');
    const input = root.querySelector('.number-input');
    input.value = filled ? '5' : '';

    const current = () => (input.value === '' ? 0 : parseInt(input.value, 10) || 0);
    const clamp = v => Math.min(max, Math.max(min, v));

    function render() {
        root.classList.toggle('is-filled', input.value !== '');
        minus.disabled = disabled || current() <= min;
        plus.disabled = disabled || current() >= max;
    }

    function setValue(v) {
        input.value = String(clamp(v));
        render();
    }

    if (disabled) {
        input.disabled = true;
    } else {
        minus.addEventListener('click', () => setValue(current() - step));
        plus.addEventListener('click', () => setValue(current() + step));
        input.addEventListener('input', () => {
            input.value = input.value.replace(/\D/g, '');
            render();
        });
        input.addEventListener('blur', () => {
            if (input.value !== '') setValue(current());
        });
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp') { e.preventDefault(); setValue(current() + step); }
            if (e.key === 'ArrowDown') { e.preventDefault(); setValue(current() - step); }
        });
    }

    render();
    return root;
}

const numberPreview = document.getElementById('numberPreview');

if (numberPreview) {
    const numState = document.getElementById('numberState');
    const numValue = document.getElementById('numberValue');
    const numSize = document.getElementById('numberSize');

    function updateNumberPreview() {
        numberPreview.innerHTML = '';
        numberPreview.append(createNumber({
  state: numState.value,
  filled: numValue.value === 'filled',
  size: numSize?.value || 'l'
}));
    }
    [numState, numValue, numSize].forEach(c => c?.addEventListener('change', updateNumberPreview));
    updateNumberPreview();

    const matrix = document.getElementById('numberMatrix');
    if (matrix) {
        matrix.classList.add('number-matrix');
        const states = ['default', 'hover', 'active', 'focus', 'disabled'];
        matrix.append(document.createElement('span'));
        ['Not filled', 'Filled'].forEach(t => {
            const h = document.createElement('span');
            h.className = 'm-head';
            h.textContent = t;
            matrix.append(h);
        });
        states.forEach(state => {
            const row = document.createElement('span');
            row.className = 'm-row';
            row.textContent = state[0].toUpperCase() + state.slice(1);
            matrix.append(row);
            [false, true].forEach(filled => {
                const cell = document.createElement('span');
                cell.className = 'm-cell';
                cell.append(createNumber({ state, filled }));
                matrix.append(cell);
            });
        });
    }
}

// ==========================================
// LIQUID SQUARES (страница Colors)
// «Жидкие квадратики»: след за курсором рисует сетку из
// квадратов в оттенках primary -> secondary, след затухает.
// ==========================================

(function () {
    const canvas = document.getElementById('liquidCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const CELL = 18;
    const GAP = 3;
    const RADIUS = 3;
    const STEP = CELL + GAP;
    const TRAIL = 0.9;          // секунды жизни краски
    const FADE = 1 / (TRAIL * 60);

    // Градиент из четырех опорных цветов палитры
    const STOPS = [
        [94, 86, 186],
        [112, 102, 220],
        [182, 106, 210],
        [208, 119, 240]
    ];

    function paletteColor(t) {
        const seg = Math.min(STOPS.length - 2, Math.floor(t * (STOPS.length - 1)));
        const local = t * (STOPS.length - 1) - seg;
        const a = STOPS[seg], b = STOPS[seg + 1];
        return [
            a[0] + (b[0] - a[0]) * local,
            a[1] + (b[1] - a[1]) * local,
            a[2] + (b[2] - a[2]) * local
        ];
    }

    let W = 0, H = 0, dpr = 1;
    const ink = new Map(); // "x:y" -> { life, heat }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = rect.width;
        H = rect.height;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    function paint(cx, cy, heat) {
        const ix = Math.round(cx / STEP);
        const iy = Math.round(cy / STEP);
        const r = 1; // ширина мазка ~5 клеток
        for (let dx = -r; dx <= r; dx++) {
            for (let dy = -r; dy <= r; dy++) {
                const key = (ix + dx) + ':' + (iy + dy);
                const cell = ink.get(key);
                if (cell) {
                    cell.life = Math.min(1, cell.life + 0.55);
                    cell.heat = Math.min(1, cell.heat + heat);
                } else {
                    ink.set(key, { x: ix + dx, y: iy + dy, life: 1, heat });
                }
            }
        }
    }

    // --- Интерактив: след за указателем ---
    let px = null, py = null;
    let lastMove = 0;

    canvas.addEventListener('pointermove', event => {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (px !== null) {
            const dist = Math.hypot(x - px, y - py);
            const heat = Math.min(1, dist / 40);
            const steps = Math.max(1, Math.ceil(dist / (STEP * 0.5)));
            for (let i = 0; i <= steps; i++) {
                paint(px + (x - px) * (i / steps), py + (y - py) * (i / steps), heat);
            }
        } else {
            paint(x, y, 0.4);
        }

        px = x;
        py = y;
        lastMove = performance.now();
    });

    canvas.addEventListener('pointerleave', () => {
        px = null;
        py = null;
    });

    // Вступительный мазок при появлении
    let introT = 0;
    let introDone = false;

    function introStroke(t) {
        const p = Math.min(1, t / 0.45);
        const x = W * (0.1 + 0.8 * p);
        const y = H * (0.5 + Math.sin(p * Math.PI * 2) * 0.18);
        paint(x, y, 0.7);
    }

    // Автоплеи, когда курсор в стороне
    let autoT = Math.random() * 100;

    function autoStroke(dt) {
        autoT += dt * 0.0013;
        const x = W * (0.5 + Math.sin(autoT * 1.3) * 0.38);
        const y = H * (0.5 + Math.sin(autoT * 2.1 + 1.2) * 0.28);
        paint(x, y, 0.25);
    }

    function lerp(a, b, t) { return a + (b - a) * t; }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        const idle = performance.now() - lastMove > 1500;
        if (!introDone) {
            introT += 1 / 60;
            introStroke(introT);
            if (introT > 0.6) introDone = true;
        } else if (idle && px === null) {
            autoStroke(16);
        }

        for (const [key, cell] of ink) {
            cell.life -= FADE;
            cell.heat = Math.max(0, cell.heat - FADE * 0.6);
            if (cell.life <= 0) {
                ink.delete(key);
                continue;
            }

            const t = Math.min(1, Math.max(0, cell.x * STEP / W));
            const base = paletteColor(t);
            let r = base[0];
            let g = base[1];
            let b = base[2];

            // свежая краска ярче
            const boost = 1 + cell.heat * 0.4;
            r = Math.min(255, r * boost + 255 * cell.heat * 0.12);
            g = Math.min(255, g * boost + 255 * cell.heat * 0.12);
            b = Math.min(255, b * boost + 255 * cell.heat * 0.12);

            // акварель: без потери насыщенности, клетка сжимается к центру
            const alpha = Math.pow(cell.life, 0.8) * 0.85 + cell.life * 0.15;
            const size = CELL * (0.25 + 0.75 * cell.life);

            ctx.fillStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${alpha})`;
            const x0 = cell.x * STEP - size / 2;
            const y0 = cell.y * STEP - size / 2;
            // четкие квадраты без размытия
            ctx.beginPath();
            ctx.roundRect(x0, y0, size, size, RADIUS);
            ctx.fill();
        }

        requestAnimationFrame(draw);
    }

    draw();
})();


// ==========================================
// SIDEBAR «ШТОРКА»
// ==========================================

(function () {
    const app = document.querySelector('.app');
    if (!app) return;

    if (localStorage.getItem('sidebar-collapsed') === '1') {
        app.classList.add('collapsed');
    }

    document.querySelectorAll('#sideToggle').forEach(btn => {
        btn.addEventListener('click', () => {
            app.classList.toggle('collapsed');
            localStorage.setItem(
                'sidebar-collapsed',
                app.classList.contains('collapsed') ? '1' : ''
            );
        });
    });
})();


// ==========================================
// FOOTER: подсветка текущей страницы
// ==========================================

(function () {
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.footer-nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === current) link.classList.add('active');
    });
})();


// ==========================================
// ШТОРКА v2: сворачивание, полоса-подсказка, клик вне меню
// ==========================================

(function () {
    const app = document.querySelector('.app');
    const sidebar = document.querySelector('.sidebar');
    if (!app || !sidebar) return;

    const setCollapsed = collapsed => {
        app.classList.toggle('collapsed', collapsed);
        localStorage.setItem('sidebar-collapsed', collapsed ? '1' : '');
    };

    if (localStorage.getItem('sidebar-collapsed') === '1') {
        app.classList.add('collapsed');
    }

    document.querySelectorAll('#curtainBtn').forEach(btn =>
        btn.addEventListener('click', () => setCollapsed(true))
    );

    document.querySelectorAll('#peekBtn').forEach(btn =>
        btn.addEventListener('click', () => setCollapsed(false))
    );

    // Закрытие щелчком по свободной области
    document.addEventListener('click', event => {
        if (!sidebar.classList.contains('open')) return;
        if (app.classList.contains('collapsed')) return;
        if (sidebar.contains(event.target)) return;
        if (event.target.closest('.burger, .peek, #curtainBtn')) return;
        setCollapsed(true);
    });

    // Мобильное меню: бургер + оверлей
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    document.querySelectorAll('#burgerBtn').forEach(btn =>
        btn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('show', sidebar.classList.contains('open'));
        })
    );

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
    });

    sidebar.querySelectorAll('.nav-link, .nav-heading-link').forEach(link =>
        link.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('show');
        })
    );
})();




// ==========================================
// ШТОРКА v3: иконка следует за курсором у края
// ==========================================

(function () {
    const app = document.querySelector('.app');
    const sidebar = document.querySelector('.sidebar');
    const curtain = document.querySelector('#curtainBtn');
    const peek = document.querySelector('#peekBtn');
    if (!app || !sidebar || !curtain || !peek) return;

    const clampY = y => Math.max(56, Math.min(window.innerHeight - 88, y));

    window.addEventListener('pointermove', event => {
        if (app.classList.contains('collapsed')) {
            // Скрыто: подход к самому краю (до 8px) открывает меню
            if (event.clientX <= 8) {
                openSidebar();
            }
            curtain.style.opacity = '';
        }
    });

    function openSidebar() {
        app.classList.remove('collapsed');
        localStorage.setItem('sidebar-collapsed', '');
    }

    peek.addEventListener('pointerenter', openSidebar);
    peek.addEventListener('click', openSidebar);

    document.addEventListener('click', event => {
        if (app.classList.contains('collapsed') && event.clientX <= 28) {
            openSidebar();
        }
    });
})();


// Клик по правой полосе бокового меню закрывает его
document.addEventListener('click', event => {
    const app = document.querySelector('.app');
    const sidebar = document.querySelector('.sidebar');
    if (!app || !sidebar || app.classList.contains('collapsed')) return;
    if (event.target.closest('a, button, input, select, label')) return;
    const rect = sidebar.getBoundingClientRect();
    if (rect.width > 0 && rect.right - event.clientX <= 44) {
        app.classList.add('collapsed');
        localStorage.setItem('sidebar-collapsed', '1');
    }
});


// ==========================================
// MENU ITEM PLAYGROUND
// Работает только на странице menuitem.html
// ==========================================

(function () {
    const mi = document.getElementById('miDemo');
    if (!mi) return;

    const typeSelect = document.getElementById('miType');
    const stateSelect = document.getElementById('miState');
    const selectedToggle = document.getElementById('miSelected');
    const hintToggle = document.getElementById('miHint');

    const ICON_SVG = mi.querySelector('.mi-icon').outerHTML;
    const CARET_SVG = mi.querySelector('.mi-caret').outerHTML;

    const STATES = ['st-hover', 'st-focus', 'st-disabled'];

    function update() {
        const type = typeSelect?.value || 'default';
        const state = stateSelect?.value || 'default';

        mi.classList.remove(...STATES, 'mi-divider', 'mi-textdivider', 'is-selected');
        if (type === 'textdivider') {
            if (state === 'hover') mi.classList.add('st-hover');
            if (state === 'focus') mi.classList.add('st-focus');
            if (state === 'disabled') mi.classList.add('st-disabled');
        } else if (state !== 'default') {
            mi.classList.add(`st-${state}`);
        }
        if (selectedToggle?.checked && type === 'default') mi.classList.add('is-selected');

        const hint = hintToggle?.checked
            ? '<span class="mi-hint">Hint</span>'
            : '';

        if (type === 'divider') {
            mi.classList.add('mi-divider');
            mi.innerHTML = '<hr>';
        } else if (type === 'textdivider') {
            mi.classList.add('mi-textdivider');
            mi.innerHTML =
                '<span class="mi-body"><span class="mi-text">Text</span></span>';
        } else {
            mi.innerHTML =
                ICON_SVG +
                '<span class="mi-body"><span class="mi-text">Text</span>' + hint + '</span>' +
                CARET_SVG;
        }

        mi.disabled = type === 'divider' || (state === 'disabled' && type === 'default');
    }

    [typeSelect, stateSelect, selectedToggle, hintToggle].forEach(control => {
        control?.addEventListener('change', update);
    });

    update();
})();


/* =========================================
   FILE + DRAG & DROP
========================================= */

const FILE_ICONS = {
    file: '<svg class="file-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7l-4-4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 3v4h4" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 9.6 4.2 4.2 0 0 1 17.2 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 20v-7m0 0l-2.5 2.5M12 13l2.5 2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* Один файл в списке. state: uploading | uploaded | hover | error | focus | disabled */
function createFileItem({ name = 'File.pdf', state = 'uploaded', progress = 30, onRemove } = {}) {
    const el = document.createElement('div');
    el.className = 'file-item';
    el.innerHTML =
        FILE_ICONS.file +
        '<div class="file-body">' +
          '<div class="file-row"><span class="file-name"></span><span class="file-percent"></span></div>' +
          '<div class="file-bar"><span></span></div>' +
        '</div>' +
        '<button type="button" class="file-x" aria-label="Remove file">' + FILE_ICONS.x + '</button>';

    const x = el.querySelector('.file-x');
    el.querySelector('.file-name').textContent = name;

    el.setState = function (s, p = 0) {
        el.classList.remove('is-uploading', 'is-uploaded', 'is-hover', 'is-error', 'is-focus', 'is-disabled');
        if (s === 'hover') el.classList.add('is-uploaded', 'is-hover');
        else el.classList.add(`is-${s}`);
        el.querySelector('.file-percent').textContent = p + '%';
        el.querySelector('.file-bar span').style.width = p + '%';
        x.disabled = s === 'disabled';
    };

    x.addEventListener('click', () => {
        el.remove();
        if (onRemove) onRemove(el);
    });

    el.setState(state, progress);
    return el;
}

/* Имитация загрузки: 0 → 100%, затем Uploaded */
function simulateUpload(el, from = 0) {
    let p = from;
    const timer = setInterval(() => {
        if (!el.isConnected) { clearInterval(timer); return; }
        p += Math.random() * 16 + 6;
        if (p >= 100) {
            clearInterval(timer);
            el.setState('uploaded');
        } else {
            el.setState('uploading', Math.round(p));
        }
    }, 280);
}

function addUploadedFiles(fileList, container) {
    Array.from(fileList).forEach(file => {
        const item = createFileItem({ name: file.name, state: 'uploading', progress: 0 });
        container.append(item);
        simulateUpload(item);
    });
}

function pickFiles(callback) {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.addEventListener('change', () => callback(input.files));
    input.click();
}

/* ---------- File page: состояния ---------- */

const fileDemo = document.getElementById('fileDemo');

if (fileDemo) {
    const fileState = document.getElementById('fileState');

    function updateFileDemo() {
        fileDemo.innerHTML = '';
        fileDemo.append(createFileItem({ state: fileState.value, progress: 30 }));
    }
    fileState.addEventListener('change', updateFileDemo);
    updateFileDemo();
}

/* ---------- File page: Button Upload + Slot-List ---------- */

const uploadDemo = document.getElementById('uploadDemo');

if (uploadDemo) {
    const toggle = document.getElementById('uploadBtnToggle');
    const slots = document.getElementById('uploadSlots');

    function updateUploadDemo() {
        uploadDemo.innerHTML = '';

        const list = document.createElement('div');
        list.className = 'slot-list';

        if (slots.value !== 'empty') {
            list.append(createFileItem({ state: 'uploaded' }), createFileItem({ state: 'uploaded' }));
        }
        if (slots.value === 'three') {
            list.append(createFileItem({ state: 'uploading', progress: 30 }));
        }

        if (toggle.checked) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'demo-button size-small';  // кнопки из buttons.html: primary, размер Small
            btn.textContent = 'Загрузить';
            btn.addEventListener('click', () => pickFiles(files => addUploadedFiles(files, list)));
            uploadDemo.append(btn);
        }
        uploadDemo.append(list);
    }

    [toggle, slots].forEach(c => c.addEventListener('change', updateUploadDemo));
    updateUploadDemo();
}

/* ---------- Drag & Drop ---------- */

const ddDemo = document.getElementById('ddDemo');

if (ddDemo) {
    const ddPrompt = document.getElementById('ddPrompt');
    const ddFiles = document.getElementById('ddFiles');
    const ddSize = document.getElementById('ddSize');
    const ddState = document.getElementById('ddState');

    ddPrompt.innerHTML = FILE_ICONS.cloud +
        '<span>Перетащите или <span class="dd-link">выберите</span> файл</span>';

    const isDisabled = () => ddState.value === 'disabled';

    function updateDd() {
        const size = ddSize.value;
        const state = ddState.value;

        ddDemo.className = `dd dd-${size}`;
        if (!['default', 'uploading'].includes(state)) ddDemo.classList.add(`st-${state}`);
        ddDemo.tabIndex = state === 'disabled' ? -1 : 0;
        ddDemo.setAttribute('aria-disabled', state === 'disabled');

        ddFiles.innerHTML = '';
        if (state === 'uploading') {
            ddFiles.append(createFileItem({ state: 'uploaded' }), createFileItem({ state: 'uploaded' }));
            if (size === 's') ddFiles.append(createFileItem({ state: 'uploading', progress: 30 }));
        }
    }

    [ddSize, ddState].forEach(c => c.addEventListener('change', updateDd));
    updateDd();

    // Реальное поведение
    ddDemo.addEventListener('click', () => {
        if (!isDisabled()) pickFiles(files => addUploadedFiles(files, ddFiles));
    });

    ddDemo.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && !isDisabled()) {
            e.preventDefault();
            ddDemo.click();
        }
    });

    ['dragenter', 'dragover'].forEach(type => {
        ddDemo.addEventListener(type, e => {
            e.preventDefault();
            if (!isDisabled()) ddDemo.classList.add('is-dragover');
        });
    });

    ddDemo.addEventListener('dragleave', () => ddDemo.classList.remove('is-dragover'));

    ddDemo.addEventListener('drop', e => {
        e.preventDefault();
        ddDemo.classList.remove('is-dragover');
        if (!isDisabled()) addUploadedFiles(e.dataTransfer.files, ddFiles);
    });
}

/* =========================================
   BUTTONS: живой сниппет кода + Copy
========================================= */

const buttonCode = document.getElementById('buttonCode');

if (buttonCode && typeof demoButton !== 'undefined' && demoButton) {
    const copyBtn = document.getElementById('buttonCodeCopy');

    function renderButtonCode() {
        // Классы без демонстрационных состояний (state-*): состояния возникают сами
        const classes = [...demoButton.classList].filter(c => !c.startsWith('state-'));
        const disabled = document.getElementById('stateSelect')?.value === 'disabled';
        const counter = document.getElementById('counterToggle')?.checked ? ' (3)' : '';
        const left = document.getElementById('leftIconToggle')?.checked;
        const right = document.getElementById('rightIconToggle')?.checked;

        const lines = [`<button class="${classes.join(' ')}"${disabled ? ' disabled' : ''}>`];
        if (left)  lines.push('  <span class="btn-arrow-flip"><svg class="btn-arrow">…</svg></span>');
        lines.push(`  <span>Button${counter}</span>`);
        if (right) lines.push('  <svg class="btn-arrow">…</svg>');
        lines.push('</button>');

        buttonCode.textContent = lines.join('\n');
    }

    ['stateSelect', 'sizeSelect', 'styleSelect', 'counterToggle', 'leftIconToggle', 'rightIconToggle']
        .forEach(id => document.getElementById(id)?.addEventListener('change', renderButtonCode));

    renderButtonCode();

    copyBtn?.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(buttonCode.textContent);
            copyBtn.textContent = 'Copied';
            copyBtn.classList.add('is-copied');
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
                copyBtn.classList.remove('is-copied');
            }, 1500);
        } catch (e) {}
    });
}

/* =========================================
   ICON BUTTON: живой код + спецификация
   (значения спецификации считываются из реальных стилей)
========================================= */

(function () {
    const ib = document.getElementById('demoIconButton');
    if (!ib) return;

    /* ---------- Код + Copy ---------- */
    const codeEl = document.getElementById('ibCode');
    const copyBtn = document.getElementById('ibCodeCopy');

    function renderIbCode() {
        if (!codeEl) return;
        // Без демонстрационных состояний (is-*): состояния возникают сами
        const classes = [...ib.classList].filter(c => !c.startsWith('is-'));
        codeEl.textContent = [
            `<button class="${classes.join(' ')}" aria-label="Описание действия"${ib.disabled ? ' disabled' : ''}>`,
            '  <svg viewBox="0 0 24 24">…</svg>',
            '</button>'
        ].join('\n');
    }

    ['ibStateSelect', 'ibSizeSelect', 'ibVariantSelect']
        .forEach(id => document.getElementById(id)?.addEventListener('change', renderIbCode));
    renderIbCode();

    copyBtn?.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(codeEl.textContent);
            copyBtn.textContent = 'Copied';
            copyBtn.classList.add('is-copied');
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
                copyBtn.classList.remove('is-copied');
            }, 1500);
        } catch (e) {}
    });

    /* ---------- Спецификация из computed styles ---------- */
    const sizesBody = document.getElementById('ibSpecSizes');
    const colorsBody = document.getElementById('ibSpecColors');
    if (!sizesBody && !colorsBody) return;

    const stage = document.createElement('div');
    stage.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;';
    document.body.append(stage);

    const iconHTML = ib.innerHTML;

    function make(classes, disabled) {
        const b = document.createElement('button');
        b.className = 'icon-btn ' + classes;
        b.style.transition = 'none';
        b.disabled = !!disabled;
        b.innerHTML = iconHTML;
        stage.append(b);
        return b;
    }

    const num = v => Math.round(parseFloat(v) * 100) / 100;

    function toHex(color) {
        const m = color.match(/rgba?\(([^)]+)\)/);
        if (!m) return color;
        const [r, g, b, a = 1] = m[1].split(',').map(s => parseFloat(s));
        if (a === 0) return 'transparent';
        return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    }

    if (sizesBody) {
        const rows = [
            ['ib-s', 'Small', 'Плотные интерфейсы, таблицы, карточки'],
            ['ib-m', 'Medium', 'Основной размер в большинстве интерфейсов'], 
            ['ib-l', 'Large', 'Главные панели инструментов, крупные элементы управления']
        ];
        sizesBody.innerHTML = rows.map(([cls, name, when]) => {
            const b = make('ib-primary ' + cls);
            const r = b.getBoundingClientRect();
            const cs = getComputedStyle(b);
            const svg = b.querySelector('svg');
            const radius = parseFloat(cs.borderTopLeftRadius);
            return `<tr>
                <td><strong>${name}</strong><br><span class="token">${cls}</span></td>
                <td>${num(r.width)} × ${num(r.height)} px</td>
                <td>${when}</td>
            </tr>`;
        }).join('');
    }

    stage.remove();
})();
/* =========================================
   DOCS KIT: живой код + спецификация для всех компонентов
   Добавить в КОНЕЦ script.js (после всех блоков с компонентами).

   Подключение на странице — только разметкой:
     <div class="code-block" data-code-for="#chipPreview"> … </div>
     <tbody data-spec="chip" data-cols="name,height,padx,…"></tbody>   — таблица вариантов
     <tbody data-props="select"></tbody>                              — список «параметр — значение»
========================================= */

(function () {

    /* ---------- 1. Живой код ---------- */

    const VOID = new Set(['input', 'br', 'img', 'hr']);
    const KEEP_ATTRS = ['type', 'role', 'aria-label', 'placeholder', 'inputmode', 'name', 'href', 'for', 'rows'];

    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const STATE_CLASS = /^(is-|st-|state-)/;

    function cleanClass(el) {
        // демонстрационные состояния (is-*, st-*, state-*) в код не попадают
        return [...el.classList].filter(c => !STATE_CLASS.test(c)).join(' ');
    }

    function attrsOf(el) {
        const out = [];
        const cls = cleanClass(el);
        if (cls) out.push(`class="${cls}"`);
        KEEP_ATTRS.forEach(a => {
            if (el.hasAttribute(a)) out.push(`${a}="${esc(el.getAttribute(a))}"`);
        });
        if (el.tagName === 'INPUT') {
            if (['text', 'number'].includes(el.type) && el.value) out.push(`value="${esc(el.value)}"`);
            if (el.checked) out.push('checked');
        }
        if (el.disabled || el.hasAttribute('disabled')) out.push('disabled');
        if (el.hasAttribute('hidden')) out.push('hidden');
        return out.length ? ' ' + out.join(' ') : '';
    }

    function serialize(node, depth) {
        const pad = '  '.repeat(depth);
        if (node.nodeType === 3) {
            const t = node.textContent.replace(/\s+/g, ' ').trim();
            return t ? pad + esc(t) : '';
        }
        if (node.nodeType !== 1) return '';

        const tag = node.tagName.toLowerCase();
        if (tag === 'svg') {
            const c = cleanClass(node);
            return `${pad}<svg${c ? ` class="${c}"` : ''}>…</svg>`;
        }

        const attrs = attrsOf(node);
        if (VOID.has(tag)) return `${pad}<${tag}${attrs}>`;

        const kids = [...node.childNodes].map(n => serialize(n, depth + 1)).filter(Boolean);
        if (!kids.length) return `${pad}<${tag}${attrs}></${tag}>`;
        if (!node.children.length) return `${pad}<${tag}${attrs}>${kids[0].trim()}</${tag}>`;
        return `${pad}<${tag}${attrs}>\n${kids.join('\n')}\n${pad}</${tag}>`;
    }

    function codeRoot(target) {
        let root = target;
        if (target.matches('.preview-stage') || /Preview$/.test(target.id)) {
            root = target.firstElementChild;
        }
        // служебные обёртки превью пропускаем
        while (root && root.classList.contains('switch-preview-item') && root.firstElementChild) {
            root = root.firstElementChild;
        }
        return root;
    }

    function initCodeBlock(block) {
        const target = document.querySelector(block.dataset.codeFor);
        const codeEl = block.querySelector('code');
        const copyBtn = block.querySelector('.code-copy');
        if (!target || !codeEl) return;

        function render() {
            const root = codeRoot(target);
            codeEl.textContent = root ? serialize(root, 0) : '';
        }

        new MutationObserver(render).observe(target, {
            subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'disabled']
        });
        target.addEventListener('input', render);
        target.addEventListener('change', render);
        render();

        copyBtn?.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(codeEl.textContent);
                copyBtn.textContent = 'Copied';
                copyBtn.classList.add('is-copied');
                setTimeout(() => {
                    copyBtn.textContent = 'Copy';
                    copyBtn.classList.remove('is-copied');
                }, 1500);
            } catch (e) {}
        });
    }

    /* ---------- 2. Хелперы измерений ---------- */

    const num = v => Math.round(parseFloat(v) * 100) / 100;
    const px = v => `${num(v)} px`;

    // Типографика: токен подбирается по ДВУМ параметрам — размеру и межстрочному
    // (--heading-xl-size: 48px + --heading-xl-line: 64px). Если межстрочный
    // у компонента свой (например line-height: 1), ищем по размеру.
    const FONT_TOKENS = ['heading-xxl', 'heading-xl', 'heading-l', 'heading-m', 'heading-s', 'heading-xs',
                         'body-l', 'body-m', 'body-s', 'caption-m', 'caption-s'];

    function fontToken(size, line) {
        const root = getComputedStyle(document.documentElement);
        let bySize = null;
        for (const name of FONT_TOKENS) {
            const s = parseFloat(root.getPropertyValue(`--${name}-size`));
            const l = parseFloat(root.getPropertyValue(`--${name}-line`));
            if (s && Math.abs(s - size) < 0.5) {
                if (line && l && Math.abs(l - line) < 0.5) return name;
                if (!bySize) bySize = name;
            }
        }
        return bySize;
    }

    // Сверху «размер / межстрочный», ниже — название токена
    function textInfo(el) {
        const cs = getComputedStyle(el);
        const fs = parseFloat(cs.fontSize);
        const lh = parseFloat(cs.lineHeight);
        const sizes = `${num(fs)}${isNaN(lh) ? '' : ' / ' + num(lh)} px`;
        const t = fontToken(fs, lh);
        return t ? `${sizes}<br><span class="token">${t}</span>` : sizes;
    }

    // Ширина обводки: браузер округляет border до физических пикселей
    function declaredBorder(el) {
        let found = null;
        const visit = rules => {
            for (const r of rules) {
                if (r.cssRules && !r.selectorText) { visit(r.cssRules); continue; }
                if (!r.selectorText || !r.style) continue;
                let ok = false;
                try { ok = el.matches(r.selectorText); } catch (e) {}
                if (!ok) continue;
                const raw = r.style.getPropertyValue('border-width')
                    || r.style.getPropertyValue('border-top-width')
                    || r.style.getPropertyValue('border');
                const m = raw && raw.match(/(\d*\.?\d+)px/);
                if (m) found = parseFloat(m[1]);
            }
        };
        try { for (const sh of document.styleSheets) visit(sh.cssRules); } catch (e) {}
        return found;
    }

    function borderWidth(el) {
        const d = declaredBorder(el);
        return d !== null ? d : parseFloat(getComputedStyle(el).borderTopWidth);
    }

    const size = el => {
        const r = el.getBoundingClientRect();
        return `${num(r.width)} × ${num(r.height)} px`;
    };
    const height = el => px(el.getBoundingClientRect().height);
    const visible = el => el && el.getBoundingClientRect().width > 0;

    // Строки списка параметров. Нулевые значения (padding 0, gap 0) не показываем.
    const rowSize   = (label, el) => visible(el) ? [label, size(el)] : null;
    const rowText   = (label, el) => el ? [label, textInfo(el)] : null;
    function rowPad(label, el) {
        const cs = getComputedStyle(el);
        const l = parseFloat(cs.paddingLeft), r = parseFloat(cs.paddingRight);
        if (!l && !r) return null;
        return [label, l === r ? px(l) : `${num(l)} / ${num(r)} px`];
    }
    function rowGap(label, el) {
        const g = parseFloat(getComputedStyle(el).columnGap);
        return g ? [label, px(g)] : null;
    }

    // Копия компонента со страницы без демо-состояний — для замеров
    function cloneOf(selector) {
        const src = document.querySelector(selector);
        if (!src) return null;
        const c = src.cloneNode(true);
        [c, ...c.querySelectorAll('*')].forEach(n => {
            n.removeAttribute('id');
            n.removeAttribute('style');
            n.removeAttribute('hidden');
            [...n.classList].filter(x => STATE_CLASS.test(x)).forEach(x => n.classList.remove(x));
        });
        return c;
    }

    /* ---------- 3. Таблицы вариантов (data-spec) ---------- */

    const COLS = {
        name:      { th: 'Вариант' },
        size:      { th: 'Размер' },
        width:     { th: 'Ширина' },
        height:    { th: 'Высота' },
        padx:      { th: 'Padding' },
        gap:       { th: 'Отступ' },
        icon:      { th: 'Иконка' },
        fonttoken: { th: 'Текст' },
        when:      { th: 'Когда' }
    };
    const DEFAULT_COLS = ['name', 'size', 'padx', 'fonttoken', 'when'];

    function specRow(v, stage, cols) {
        const el = v.make();
        stage.append(el);

        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const textEl = v.text === null ? null : (v.text ? v.text(el) : el);

        const pl = num(cs.paddingLeft), pr = num(cs.paddingRight);
        const gap = parseFloat(cs.columnGap);

        // Иконка: из самого элемента или из отдельного экземпляра (например, чипс с крестиком)
        let iconCell = '—';
        let iconHost = el;
        if (v.iconMake) { iconHost = v.iconMake(); stage.append(iconHost); }
        const iconEl = v.icon === null ? null : iconHost.querySelector(v.iconSel || 'svg');
        if (iconEl && visible(iconEl)) iconCell = size(iconEl);

        const cell = {
            name: `<strong>${v.name}</strong>${v.token ? `<br><span class="token">${v.token}</span>` : ''}`,
            size: v.hideWidth ? px(r.height) : size(el),
            width: px(r.width),
            height: px(r.height),
            padx: (pl || pr) ? (pl === pr ? px(pl) : `${pl} / ${pr} px`) : '—',
            gap: (gap && !v.noGap) ? px(gap) : '—',
            icon: iconCell,
            fonttoken: textEl ? textInfo(textEl) : '—',
            when: v.when || ''
        };

        return `<tr>${cols.map(c => `<td>${cell[c]}</td>`).join('')}</tr>`;
    }

    function dropBox(cls) {
        const d = document.createElement('div');
        d.className = 'dd ' + cls;
        const cloud = (typeof FILE_ICONS !== 'undefined') ? FILE_ICONS.cloud : '<svg viewBox="0 0 24 24"></svg>';
        d.innerHTML = `<span class="dd-prompt">${cloud}<span>Перетащите или выберите файл</span></span>`;
        return d;
    }

    const SPECS = {
        chip: () => {
            const mk = (size, close = 'without') => () => createChip({ type: 'off', close, size, state: 'default' });
            const label = el => el.querySelector('span');
            return [
                { name: 'Large',  token: 'chip-l', when: 'Основной размер, заметные фильтры',
                  make: mk('l'), text: label, iconMake: mk('l', 'with'), iconSel: '.chip-close' },
                { name: 'Medium', token: 'chip-m', when: 'Плотные списки',
                  make: mk('m'), text: label, iconMake: mk('m', 'with'), iconSel: '.chip-close' },
                { name: 'Small',  token: 'chip-s', when: 'Вторичные теги',
                  make: mk('s'), text: label, iconMake: mk('s', 'with'), iconSel: '.chip-close' }
            ];
        },
        badge: () => {
            const mk = (content, size) => () => createBadge({ style: 'default', theme: 'light', content, size });
            const label = el => el.querySelector('span');
            return [
                { name: 'Large · Text', token: 'badge-l', when: 'Статусы рядом с заголовками и в карточках',
                  hideWidth: true, make: mk('text', 'l'), text: label, iconSel: '.badge-icon' },
                { name: 'Small · Text', token: 'badge-s', when: 'Плотные списки и таблицы',
                  hideWidth: true, make: mk('text', 's'), text: label, iconSel: '.badge-icon' },
                { name: 'Large · Icon', token: 'badge-l badge-only-icon', when: 'Счётчики и индикаторы',
                  noGap: true, make: mk('icon', 'l'), text: null, iconSel: '.badge-icon' },
                { name: 'Small · Icon', token: 'badge-s badge-only-icon', when: 'Компактные места',
                  noGap: true, make: mk('icon', 's'), text: null, iconSel: '.badge-icon' }
            ];
        },
        dragdrop: () => [
            { name: 'Small', token: 'dd-s', when: 'Компактная строка загрузки',
              make: () => dropBox('dd-s'), text: el => el.querySelector('.dd-prompt span'), iconSel: '.dd-prompt svg' },
            { name: 'Medium', token: 'dd-m', when: 'Основная область загрузки',
              make: () => dropBox('dd-m'), text: el => el.querySelector('.dd-prompt span'), iconSel: '.dd-prompt svg' }
        ]
    };

    /* ---------- 4. Списки параметров (data-props) ---------- */

    function switchControl(kind, withText) {
        const label = document.createElement('label');
        label.className = 'switch-control' + (withText ? ' with-text' : '');
        const input = document.createElement('input');
        input.type = kind === 'radio' ? 'radio' : 'checkbox';
        input.checked = true;                       // чтобы галочка и точка были видны
        const visual = document.createElement('span');
        visual.className = { toggle: 'toggle-track', checkbox: 'checkbox-box', radio: 'radio-circle' }[kind];
        if (kind === 'checkbox') visual.innerHTML = '<svg class="checkbox-icon" viewBox="0 0 24 24"></svg>';
        if (kind === 'radio')    visual.innerHTML = '<svg class="radio-icon" viewBox="0 0 16 16"></svg>';
        label.append(input, visual);
        if (withText) {
            const d = document.createElement('span');
            d.className = 'switch-description';
            d.innerHTML = '<span>Label</span><small>Дополнительная информация</small>';
            label.append(d);
        }
        return label;
    }

    const PROPS = {
        select: stage => {
            const sel = createSelect({ state: 'expanded', filled: true });
            stage.append(sel);

            const field = sel.querySelector('.select-field');
            const chip = sel.querySelector('.select-badge');
            const menu = sel.querySelector('.select-menu');

            return [
                ['Высота поля', height(field)],
                rowPad('Padding по бокам', field),
                rowGap('Отступ между элементами', field),
                ['Ширина обводки', '2.5 px'],
                rowText('Текст', sel.querySelector('.select-value')),
                rowSize('Иконки', sel.querySelector('.select-icon')),
                ['Чипс «+N»', `высота ${height(chip)}`],
                rowText('Текст чипса', chip),
                ['Отступ списка от поля', px(getComputedStyle(menu).marginTop)]
            ];
        },

                // Number: размеры L (по умолчанию) и M (класс number-m).
        // Строка: [параметр, значение L, значение M]
        number: stage => {
            const build = cls => {
                const el = createNumber({ filled: true });
                if (cls) el.classList.add(cls);
                stage.append(el);
                const btn = el.querySelector('.number-btn');
                return [
                    ['Высота поля', height(el)],
                    rowPad('Padding по бокам', el),
                    rowGap('Отступ между элементами', el),
                    ['Ширина обводки', px(borderWidth(el))],
                    rowSize('Кнопка «+» и «−»', btn),
                    rowSize('Иконки «+» и «−»', btn.querySelector('svg')),
                    rowText('Текст', el.querySelector('.number-input'))
                ];
            };

            const L = build('');
            const M = build('number-m');

            // Склеиваем по строкам: пропускаем строку, если её нет в обоих размерах
            return L.map((row, i) => {
                const m = M[i];
                if (!row && !m) return null;
                const label = (row || m)[0];
                return [label, row ? row[1] : '—', m ? m[1] : '—'];
            });
        },

        switches: stage => {
            const toggle = switchControl('toggle', true);
            const checkbox = switchControl('checkbox', false);
            const radio = switchControl('radio', false);
            stage.append(toggle, checkbox, radio);

            return [
                rowSize('Toggle', toggle.querySelector('.toggle-track')),
                rowSize('Checkbox', checkbox.querySelector('.checkbox-box')),
                rowSize('Radiobutton', radio.querySelector('.radio-circle')),
                rowSize('Иконка галочки', checkbox.querySelector('.checkbox-icon')),
                rowSize('Иконка точки', radio.querySelector('.radio-icon')),
                rowGap('Отступ между элементом и текстом', toggle),
                rowText('Текст', toggle.querySelector('.switch-description > span')),
                rowText('Дополнительный текст', toggle.querySelector('.switch-description small')),
                rowGap('Отступ между текстами', toggle.querySelector('.switch-description'))
            ];
        },

        menuitem: stage => {
            const host = cloneOf('#miDemo');
            if (!host) return [];
            const wrap = document.querySelector('#miDemo').closest('.mi-wrap');
            const root = wrap ? cloneOf('.mi-wrap') : host;
            const mi = root.matches('.mi') ? root : root.querySelector('.mi');
            const hint = mi.querySelector('.mi-hint');
            if (hint) hint.style.display = 'block';       // подсказку замеряем, даже если она выключена
            stage.append(root);

            return [
                ['Высота пункта', height(mi)],
                rowPad('Padding по бокам', mi),
                rowGap('Отступ между элементами', mi),
                rowSize('Иконка слева', mi.querySelector('.mi-icon')),
                rowSize('Иконка справа', mi.querySelector('.mi-caret')),
                rowText('Текст', mi.querySelector('.mi-text')),
                rowText('Дополнительный текст', hint)
            ];
        },

        file: stage => {
            const done = createFileItem({ state: 'uploaded' });
            const busy = createFileItem({ state: 'uploading', progress: 30 });
            stage.append(done, busy);

            return [
                ['Высота плашки', height(done)],
                rowPad('Padding по бокам', done),
                rowGap('Отступ между элементами', done),
                rowSize('Иконка файла', done.querySelector('.file-icon')),
                rowSize('Иконка закрытия', done.querySelector('.file-x svg')),
                rowText('Имя файла', done.querySelector('.file-name')),
                rowText('Процент загрузки', busy.querySelector('.file-percent')),
                ['Высота полосы прогресса', height(busy.querySelector('.file-bar'))]
            ];
        },

        input: stage => {
    const large = cloneOf('#inputDemo');
    const medium = cloneOf('#inputDemo');

    if (!large || !medium) return [];

    large.classList.remove('field-m');
    medium.classList.add('field-m');

    stage.append(large, medium);

    const measure = el => {
        const box = el.querySelector('.field-box');
        const input = el.querySelector('.field-input');
        const bw = box ? borderWidth(box) : 0;
        const bwInput = input ? borderWidth(input) : 0;

        return [
            box && ['Высота поля', height(box)],
            box && rowPad(
                'Padding по бокам',
                input && parseFloat(getComputedStyle(box).paddingLeft)
                    ? box
                    : input
            ),
            box && rowGap('Отступ между элементами', box),
            (bw || bwInput)
                ? ['Ширина обводки', px(bw || bwInput)]
                : null,
            input && rowText('Текст поля', input),
            rowText('Подпись', el.querySelector('.field-label')),
            rowText('Описание', el.querySelector('.field-desc')),
            rowSize(
                'Иконка у подписи',
                el.querySelector('.field-side-icon')
            ),
            rowSize(
                'Иконка в поле',
                el.querySelector('.field-star')
            )
        ];
    };

    const largeRows = measure(large);
    const mediumRows = measure(medium);

    return largeRows.map((row, index) => {
        if (!row) return null;

        return [
            row[0],
            row[1],
            mediumRows[index]?.[1] || '—'
        ];
    });
},

        textarea: stage => {
            const el = cloneOf('#taDemo');
            if (!el) return [];
            const err = el.querySelector('.ta-error');
            if (err) err.style.display = 'block';
            stage.append(el);

            const box = el.querySelector('.ta-box');
            const tools = el.querySelector('.ta-toolbar');
            const input = el.querySelector('.ta-input');

            return [
                box && ['Высота поля', '160px'],
                box && ['Ширина обводки', '2.5px'],
                input && rowPad('Padding текста по бокам', input),
                tools && ['Высота тулбара', height(tools)],
                tools && rowSize('Иконки тулбара', tools.querySelector('svg')),
                tools && rowGap('Отступ между иконками', tools),
                input && rowText('Текст', input),
                rowText('Текст ошибки', err)
            ];
        }
    };
    

    /* ---------- 5. Сборка таблиц ---------- */

    function initSpecs() {
        const bodies = document.querySelectorAll('[data-spec]');
        const propBodies = document.querySelectorAll('[data-props]');
        if (!bodies.length && !propBodies.length) return;

        // Скрытая «сцена» нужна только для замеров
        const stage = document.createElement('div');
        stage.style.cssText = 'position:absolute;left:-9999px;top:0;width:600px;visibility:hidden;';
        document.body.append(stage);

        bodies.forEach(body => {
            const make = SPECS[body.dataset.spec];
            if (!make) return;

            const cols = body.dataset.cols
                ? body.dataset.cols.split(',').map(c => c.trim()).filter(c => COLS[c])
                : DEFAULT_COLS;

            const thead = body.closest('table')?.querySelector('thead');
            if (thead) {
                thead.innerHTML = '<tr>' + cols.map(c => `<th>${COLS[c].th}</th>`).join('') + '</tr>';
            }

            try {
                body.innerHTML = make().map(v => specRow(v, stage, cols)).join('');
            } catch (e) {
                console.warn('Spec failed for', body.dataset.spec, e);
            }
        });

        propBodies.forEach(body => {
    const make = PROPS[body.dataset.props];
    if (!make) return;

    try {
        body.innerHTML = make(stage)
            .filter(Boolean)
            .map(row => {
                if (['input', 'number'].includes(body.dataset.props))  {
                    const [label, large, medium] = row;

                    return `
                        <tr>
                            <td><strong>${label}</strong></td>
                            <td>${large}</td>
                            <td>${medium}</td>
                        </tr>
                    `;
                }

                const [label, value] = row;

                return `
                    <tr>
                        <td><strong>${label}</strong></td>
                        <td>${value}</td>
                    </tr>
                `;
            })
            .join('');
    } catch (e) {
        console.warn('Props failed for', body.dataset.props, e);
    }
});

        stage.remove();
    }

    /* ---------- Старт ---------- */

    function start() {
        document.querySelectorAll('[data-code-for]').forEach(initCodeBlock);
        initSpecs();
    }

    // Шрифты влияют на ширину текста — ждём их загрузки
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    else start();
})();

/* =========================================
   CONTROLS: свой выпадающий список вместо нативного <select>
   Работает на всех страницах с playground.
   Нативный <select> остаётся в DOM (скрыт), поэтому весь старый код,
   который читает select.value и слушает 'change', продолжает работать.
   Добавить в КОНЕЦ script.js.
========================================= */

(function () {

    const CHEVRONS = (typeof SEL_ICONS !== 'undefined')
        ? SEL_ICONS.down + SEL_ICONS.up
        : '<svg class="select-chevron down" viewBox="0 0 24 24" fill="none"><path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<svg class="select-chevron up" viewBox="0 0 24 24" fill="none"><path d="M7 14l5-5 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    const openMenus = new Set();

    function closeAll(except) {
        openMenus.forEach(api => { if (api !== except) api.close(); });
    }

    document.addEventListener('click', e => {
        openMenus.forEach(api => { if (!api.root.contains(e.target)) api.close(); });
    });

    function enhance(native) {
        if (native.dataset.enhanced) return;
        native.dataset.enhanced = '1';

        const options = [...native.options];

        const root = document.createElement('div');
        root.className = 'select select-m select-control is-filled';

        const field = document.createElement('div');
        field.className = 'select-field';
        field.setAttribute('role', 'combobox');
        field.setAttribute('aria-haspopup', 'listbox');
        field.setAttribute('aria-expanded', 'false');
        field.tabIndex = native.disabled ? -1 : 0;
        field.innerHTML = '<span class="select-value"></span>' + CHEVRONS;

        const menu = document.createElement('ul');
        menu.className = 'select-menu';
        menu.setAttribute('role', 'listbox');

        const items = options.map((opt, i) => {
            const li = document.createElement('li');
            li.className = 'select-option';
            li.setAttribute('role', 'option');
            li.textContent = opt.textContent.trim();
            li.addEventListener('click', () => choose(i));
            menu.append(li);
            return li;
        });

        let activeIndex = native.selectedIndex;

        function render() {
            const sel = native.selectedIndex;
            field.querySelector('.select-value').textContent = options[sel]?.textContent.trim() || '';
            items.forEach((li, i) => {
                li.classList.toggle('is-selected', i === sel);
                li.setAttribute('aria-selected', i === sel);
            });
        }

        function highlight(i) {
            activeIndex = (i + items.length) % items.length;
            items.forEach((li, k) => li.classList.toggle('is-active-option', k === activeIndex));
            items[activeIndex].scrollIntoView?.({ block: 'nearest' });
        }

        function open() {
            if (native.disabled) return;
            closeAll(api);
            root.classList.add('is-expanded');
            field.setAttribute('aria-expanded', 'true');
            openMenus.add(api);
            highlight(native.selectedIndex);
        }

        function close() {
            root.classList.remove('is-expanded');
            field.setAttribute('aria-expanded', 'false');
            items.forEach(li => li.classList.remove('is-active-option'));
            openMenus.delete(api);
        }

        function choose(i) {
            if (native.selectedIndex !== i) {
                native.selectedIndex = i;
                // старый код слушает именно нативный select
                native.dispatchEvent(new Event('change', { bubbles: true }));
            }
            render();
            close();
            field.focus();
        }

        const api = { root, close };

        field.addEventListener('click', () => (root.classList.contains('is-expanded') ? close() : open()));

        field.addEventListener('keydown', e => {
            const isOpen = root.classList.contains('is-expanded');
            switch (e.key) {
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    isOpen ? choose(activeIndex) : open();
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    isOpen ? highlight(activeIndex + 1) : open();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    isOpen ? highlight(activeIndex - 1) : open();
                    break;
                case 'Escape':
                    if (isOpen) { e.preventDefault(); close(); }
                    break;
                case 'Tab':
                    close();
                    break;
            }
        });

        // Клик по подписи фокусирует наш список
        if (native.id) {
            document.querySelector(`label[for="${native.id}"]`)?.addEventListener('click', e => {
                e.preventDefault();
                field.focus();
            });
        }

        // Если значение поменяли программно и вызвали change — обновляем отображение
        native.addEventListener('change', render);

        native.classList.add('native-select-hidden');
        native.tabIndex = -1;
        native.setAttribute('aria-hidden', 'true');

        root.append(field, menu);
        native.insertAdjacentElement('afterend', root);
        render();
    }

    function start() {
        document.querySelectorAll('.controls select').forEach(enhance);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();