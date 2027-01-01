'use strict';
const destinations = [
  ['Japan', 'Kyoto', 'Asia'], ['India', 'Jaipur', 'Asia'],
  ['South Korea', 'Seoul', 'Asia'], ['Thailand', 'Bangkok', 'Asia'],
  ['Vietnam', 'Hanoi', 'Asia'], ['Singapore', 'Singapore', 'Asia'],
  ['Malaysia', 'Kuala Lumpur', 'Asia'], ['Indonesia', 'Yogyakarta', 'Asia'],
  ['Portugal', 'Lisbon', 'Europe'], ['Spain', 'Barcelona', 'Europe'],
  ['France', 'Paris', 'Europe'], ['Italy', 'Rome', 'Europe'],
  ['Germany', 'Berlin', 'Europe'], ['Netherlands', 'Amsterdam', 'Europe'],
  ['Greece', 'Athens', 'Europe'], ['Ireland', 'Dublin', 'Europe'],
  ['United Kingdom', 'Edinburgh', 'Europe'], ['Canada', 'Vancouver', 'North America'],
  ['United States', 'San Francisco', 'North America'], ['Mexico', 'Mexico City', 'North America'],
  ['Costa Rica', 'San José', 'North America'], ['Brazil', 'Rio de Janeiro', 'South America'],
  ['Argentina', 'Buenos Aires', 'South America'], ['Peru', 'Cusco', 'South America'],
  ['Chile', 'Santiago', 'South America'], ['Morocco', 'Marrakesh', 'Africa'],
  ['South Africa', 'Cape Town', 'Africa'], ['Kenya', 'Nairobi', 'Africa'],
  ['Australia', 'Melbourne', 'Oceania'], ['New Zealand', 'Wellington', 'Oceania']
].map(([country, city, region]) => Object.freeze({ country, city, region }));
Object.freeze(destinations);

function filterDestinations(items, query = '', region = '', savedOnly = false, favorites = []) {
  const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return items.filter(({ country, city, region: area }) =>
    terms.every(term => normalize(`${country} ${city}`).includes(term)) &&
    (!region || region === area) && (!savedOnly || favorites.includes(country)));
}
function nextIndex(index, step, count) {
  return count ? ((index + step) % count + count) % count : 0;
}
function readFavorites(raw) {
  try {
    const value = JSON.parse(raw || '[]');
    return Array.isArray(value) ? [...new Set(value.filter(x => destinations.some(d => d.country === x)))] : [];
  } catch { return []; }
}
if (typeof module !== 'undefined') module.exports = { destinations, filterDestinations, nextIndex, readFavorites };
