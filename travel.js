'use strict';
const key = 'solo-travel-favorites-v1';
const byId = (id) => document.getElementById(id);
let favorites = [];
let pointer = 0;
try { favorites = readFavorites(localStorage.getItem(key)); } catch { /* private browsing may block storage */ }
function node(tag, content) {
  const element = document.createElement(tag);
  element.textContent = content;
  return element;
}
function showSpotlight() {
  const item = destinations[pointer];
  byId('spotlight').replaceChildren(node('p', `${pointer + 1} of ${destinations.length} · ${item.region}`), node('h3', `${item.city}, ${item.country}`));
}
function render() {
  const matches = filterDestinations(destinations, byId('filter').value, byId('region').value, byId('favorites-only').checked, favorites);
  const results = byId('results');
  results.replaceChildren();
  byId('summary').textContent = `${matches.length} of ${destinations.length} destinations`;
  for (const item of matches) {
    const card = node('article', '');
    card.className = 'card';
    const title = node('h3', item.country);
    const details = node('p', `${item.city} · ${item.region}`);
    const map = node('a', 'Explore lodging map');
    map.href = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`hostels ${item.city} ${item.country}`)}`;
    const button = node('button', favorites.includes(item.country) ? 'Remove saved' : 'Save destination');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(favorites.includes(item.country)));
    button.setAttribute('aria-label', `${button.textContent}: ${item.country}`);
    button.addEventListener('click', () => {
      favorites = favorites.includes(item.country) ? favorites.filter(x => x !== item.country) : [...favorites, item.country];
      try { localStorage.setItem(key, JSON.stringify(favorites)); } catch { /* retain in memory */ }
      render();
      const replacement = [...results.querySelectorAll('button')].find(b => b.getAttribute('aria-label').endsWith(`: ${item.country}`));
      (replacement || byId('favorites-only')).focus();
    });
    card.append(title, details, map, document.createElement('br'), button);
    results.append(card);
  }
  if (!matches.length) results.append(node('p', 'No matching destinations. Change the filters or save a destination first.'));
}
for (const id of ['filter', 'region', 'favorites-only']) byId(id).addEventListener('input', render);
for (const [id, step] of [['previous', -1], ['next', 1]]) byId(id).addEventListener('click', () => {
  pointer = nextIndex(pointer, step, destinations.length);
  showSpotlight();
});
showSpotlight();
render();
