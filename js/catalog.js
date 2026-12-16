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
            (!category.value || product.category === category.value)
        );
        if (sort.value) matches.sort(comparisons[sort.value]);

        grid.replaceChildren();
        for (const product of matches) grid.append(createCard(product, false));
        results.textContent = matches.length
            ? 'Показано ' + matches.length + ' из ' + products.length
            : 'Ничего не найдено. Измените запрос или сбросьте фильтры.';
    }

    search.addEventListener('input', render);
    category.addEventListener('change', render);
    sort.addEventListener('change', render);
    document.querySelector('#reset').addEventListener('click', () => {
        search.value = '';
        category.value = '';
        sort.value = '';
        render();
        search.focus();
    });
    render();
}

if (preview) {
    for (const product of products) preview.append(createCard(product, true));
}
if (grid) initCatalog();
