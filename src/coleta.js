const wrapper = document.getElementById('filter-wrap');
const search = document.getElementById('filter');
const status = document.getElementById('filter-status');
const points = [...document.querySelectorAll('#points article')];

function normalize(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

const records = points.map((point) => ({ point, content: normalize(point.textContent) }));

function filterPoints() {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const { point, content } of records) {
        const matches = terms.every((term) => content.includes(term));
        point.hidden = !matches;
        if (matches) visible += 1;
    }
    status.textContent = visible === 0 ? 'Nenhum ponto encontrado. Tente outro termo.'
        : visible === 1 ? '1 ponto encontrado.'
        : visible + ' pontos encontrados.';
}
search.addEventListener('input', filterPoints);
wrapper.hidden = false;
filterPoints();
