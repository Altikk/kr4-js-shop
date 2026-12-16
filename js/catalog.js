const preview = document.querySelector('.morty_cards_section');
const grid = document.querySelector('.catalog_grid');

function createCard(product, compact) {
    const card = document.createElement('article');
    card.classList.add(compact ? 'morty_card' : 'product');

    const image = document.createElement('img');
    image.src = 'images/Mortys/' + product.image;
    image.alt = product.alt;

    const title = document.createElement(compact ? 'h3' : 'h2');
    title.textContent = product.name;

    const link = document.createElement('a');
    link.href = 'contacts.html?product=' + product.id;
    if (compact) {
        link.append(title, image);
        card.append(link);
    } else {
        const price = document.createElement('p');
        price.classList.add('price');
        price.textContent = product.price + ' Bl';
        link.textContent = 'Купить';
        link.setAttribute('aria-label', 'Купить ' + product.name);
        card.append(image, title, price, link);
    }
    return card;
}

function initCatalog() {
    const search = document.querySelector('#search');
    const category = document.querySelector('#category');
    const sort = document.querySelector('#sort');
    const results = document.querySelector('#results');
    const storageKey = 'mortyshop-favorites';
    const favorites = new Set();

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
        if (Array.isArray(saved)) {
            for (const product of products) {
                if (saved.includes(product.id)) favorites.add(product.id);
            }
        }
    } catch {
        // Избранное работает до закрытия страницы, если хранилище недоступно.
    }

    const favoriteFilter = document.createElement('button');
    favoriteFilter.type = 'button';
    favoriteFilter.classList.add('favorites_filter');
    favoriteFilter.setAttribute('aria-pressed', 'false');
    document.querySelector('#reset').before(favoriteFilter);

    function updateFavoriteCount() {
        favoriteFilter.textContent = 'Избранное (' + favorites.size + ')';
    }

    function createFavoriteButton(product) {
        const button = document.createElement('button');
        button.type = 'button';
        button.classList.add('favorite_button');
        button.setAttribute('aria-label', 'Избранное: ' + product.name);

        function updateButton() {
            const active = favorites.has(product.id);
            button.textContent = active ? '♥ В избранном' : '♡ В избранное';
            button.setAttribute('aria-pressed', String(active));
        }

        button.addEventListener('click', () => {
            if (favorites.has(product.id)) favorites.delete(product.id);
            else favorites.add(product.id);

            try {
                localStorage.setItem(storageKey, JSON.stringify([...favorites]));
            } catch {
                // Продолжаем работать без сохранения между загрузками.
            }

            updateButton();
            updateFavoriteCount();
            if (favoriteFilter.getAttribute('aria-pressed') === 'true') {
                render();
                favoriteFilter.focus();
            }
        });
        updateButton();
        return button;
    }

    for (const name of new Set(products.map(product => product.category))) {
        const option = document.createElement('option');
        option.textContent = name;
        category.append(option);
    }

    const comparisons = {
        cheap: (a, b) => a.price - b.price,
        expensive: (a, b) => b.price - a.price,
        az: (a, b) => a.name.localeCompare(b.name, 'ru'),
        za: (a, b) => b.name.localeCompare(a.name, 'ru')
    };

    function render() {
        const query = search.value.trim().toLowerCase();
        const matches = products.filter(product =>
            product.name.toLowerCase().includes(query) &&
            (!category.value || product.category === category.value) &&
            (favoriteFilter.getAttribute('aria-pressed') !== 'true' || favorites.has(product.id))
        );
        if (sort.value) matches.sort(comparisons[sort.value]);

        grid.replaceChildren();
        for (const product of matches) {
            const card = createCard(product, false);
            card.append(createFavoriteButton(product));
            grid.append(card);
        }
        results.textContent = matches.length
            ? 'Показано ' + matches.length + ' из ' + products.length
            : favoriteFilter.getAttribute('aria-pressed') === 'true' && !favorites.size
                ? 'В избранном пока нет товаров.'
                : 'Ничего не найдено. Измените запрос или сбросьте фильтры.';
    }

    updateFavoriteCount();
    favoriteFilter.addEventListener('click', () => {
        const active = favoriteFilter.getAttribute('aria-pressed') === 'true';
        favoriteFilter.setAttribute('aria-pressed', String(!active));
        render();
    });
    search.addEventListener('input', render);
    category.addEventListener('change', render);
    sort.addEventListener('change', render);
    document.querySelector('#reset').addEventListener('click', () => {
        search.value = '';
        category.value = '';
        sort.value = '';
        favoriteFilter.setAttribute('aria-pressed', 'false');
        render();
        search.focus();
    });
    render();
}

if (preview) {
    for (const product of products) preview.append(createCard(product, true));
}
if (grid) initCatalog();
