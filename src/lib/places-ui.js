import { findTowns, fold, km, readTowns } from './nearby.js';

const FIRST = 12;
let towns;
/** An entry's own position, or that of its postcode where we only know the town. */
const position = (item, list) => item.dataset.at?.split(',').map(Number) ?? list.find((town) => town.zips.has(item.dataset.zip))?.zips.get(item.dataset.zip);
const loadTowns = (form) => (towns ??= fetch(form.dataset.towns).then((r) => r.json()).then(readTowns).catch(() => { towns = undefined; return []; }));

/** Hides the entries that do not fit the filters. `near`: [lat, lon] lists the closest ones instead, whatever text was typed. */
function show(form, { near, towns: list = [], title, also = [], all = false } = {}) {
  const q = near ? '' : fold(form.elements.q.value);
  const canton = form.elements.canton.value;
  const dist = form.elements.dist?.value;
  const offers = [...form.querySelectorAll('[name=offer]:checked')].map((box) => box.value);
  const has = (list, value) => (list ?? '').split(' ').includes(value);
  const found = [];
  for (const group of document.querySelectorAll('[data-canton]')) {
    let any = false;
    for (const item of group.querySelectorAll('[data-text]')) {
      item.hidden = (canton && group.dataset.canton !== canton) || !item.dataset.text.includes(q)
        || (dist && !has(item.dataset.dist, dist)) || !offers.every((o) => has(item.dataset.offers, o));
      if (!item.hidden) { any = true; found.push(item); }
    }
    group.hidden = !any || !!near;
  }
  const count = document.querySelector('[data-shown]');
  if (count) { count.textContent = count.dataset.shown.replace('#', found.length.toLocaleString('de-CH')); count.hidden = !!near; }
  document.querySelector('[data-none]').hidden = found.length > 0;
  document.querySelector('[data-locate-fail]').hidden = true;

  const box = document.querySelector('[data-near]');
  box.hidden = !near || found.length === 0;
  if (box.hidden) return found.length;
  const sorted = found.map((item) => [position(item, list), item]).filter(([at]) => at).map(([at, item]) => [km(near, at), item]).sort((a, b) => a[0] - b[0]);
  const number = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 1 });
  box.querySelector('h2').textContent = title;
  box.querySelector('ul').replaceChildren(...(all ? sorted : sorted.slice(0, FIRST)).map(([far, item]) => {
    const copy = item.cloneNode(true);
    const label = document.createElement('strong');
    label.textContent = `${number.format(far < 10 ? far : Math.round(far))} km`;
    copy.firstElementChild.append(label);
    return copy;
  }));
  const more = box.querySelector('[data-near-more]');
  more.hidden = all || sorted.length <= FIRST;
  more.onclick = () => show(form, { near, towns: list, title, also, all: true });
  const other = box.querySelector('[data-also]');
  other.replaceChildren(...also.flatMap((town) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = town.name;
    button.onclick = () => { form.elements.q.value = town.name; search(form); };
    return [' ', button];
  }));
  if (also.length > 0) other.prepend(other.dataset.also);
  return found.length;
}

/** The place found by the device, until something else is typed. */
let here = null;
const nearHere = async (form) => show(form, { near: here, towns: await loadTowns(form), title: document.querySelector('[data-near]').dataset.me });

/** A town or postcode lists what is closest to it; any other text searches the names. */
async function search(form) {
  const text = form.elements.q.value.trim();
  if (here && !text) return nearHere(form);
  here = null;
  if (!text) return show(form);
  const all = await loadTowns(form);
  const { exact, list } = findTowns(all, text);
  if (text !== form.elements.q.value.trim()) return; // typed on while the towns were loading
  if (list.length > 0 && (exact || show(form) === 0)) show(form, { near: list[0].at, towns: all, title: document.querySelector('[data-near]').dataset.near.replace('#', list[0].name), also: list.slice(1) });
  else show(form);
}

/** Runs the search and filters of the dealer and range lists, and loads a video only after a click. */
export function startPlaces() {
  document.addEventListener('focusin', (e) => { const form = e.target.closest('[data-places]'); if (form) loadTowns(form); });
  document.addEventListener('input', (e) => { const form = e.target.closest('[data-places]'); if (form) search(form); });
  document.addEventListener('submit', (e) => { if (e.target.matches('[data-places]')) e.preventDefault(); });
  document.addEventListener('click', (e) => {
    const form = e.target.closest('[data-locate]')?.form;
    if (form) {
      const fail = () => { document.querySelector('[data-locate-fail]').hidden = false; };
      if (!navigator.geolocation) return fail();
      navigator.geolocation.getCurrentPosition(({ coords }) => { here = [coords.latitude, coords.longitude]; form.elements.q.value = ''; nearHere(form); }, fail, { timeout: 10000, maximumAge: 600000 });
      return;
    }
    const button = e.target.closest('[data-video]');
    if (!button) return;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.video)}?autoplay=1`;
    frame.title = button.textContent;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    button.replaceWith(frame);
  });
}
