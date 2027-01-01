'use strict';

const bill = document.querySelector('#bill');
const find = selector => bill.querySelector(selector);
const dishes = [...bill.querySelectorAll('.dish')];
const prices = dishes.map(dish => Number(dish.dataset.bani));
const people = find('#people');
const form = find('#friend');
const guest = find('#guest');
const add = find('#add');
const remove = find('#remove');
const results = find('#results');
const breakdown = find('#breakdown');
const money = bani => (bani / 100).toLocaleString('ro-RO', {
  minimumFractionDigits: bani % 100 ? 2 : 0, maximumFractionDigits: 2
}) + ' lei';

let friends;
let active;
function start() {
  friends = [{name:'Eu', picks:new Set([0,2])}, {name:'Ana', picks:new Set([1,3])}];
  active = friends[0];
  editor(false);
  showResults(false);
  buildSeats();
  render();
}

// Folosim bani întregi. Restul merge în ordinea locurilor, independent de persoana selectată.
function totals() {
  const sums = friends.map(() => 0);
  let left = 0;
  dishes.forEach((dish, index) => {
    const owners = friends.filter(person => person.picks.has(index));
    const price = prices[index];
    if (!owners.length) left += price;
    owners.forEach((owner, i) => {
      sums[friends.indexOf(owner)] += Math.floor(price / owners.length) + Number(i < price % owners.length);
    });
    dish.setAttribute('aria-pressed', String(active.picks.has(index)));
    const note = dish.querySelector('small');
    note.textContent = owners.length ? owners.map(p => p.name).join(' · ') : 'Neatribuit';
    note.title = note.textContent;
  });
  return {sums, left};
}

function node(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

function buildSeats() {
  people.replaceChildren();
  friends.forEach(person => {
    const seat = document.createElement('button');
    seat.type = 'button';
    const initial = node('i', Array.from(person.name)[0].toLocaleUpperCase('ro'));
    initial.setAttribute('aria-hidden', 'true');
    seat.append(initial, node('b', person.name), node('span',''));
    seat.title = person.name;
    seat.addEventListener('click', () => {
      active = person;
      render();
      revealSeat(seat);
    });
    people.append(seat);
  });
}

function revealSeat(seat) {
  people.scrollLeft += seat.getBoundingClientRect().left - people.getBoundingClientRect().left
    - (people.clientWidth - seat.offsetWidth) / 2;
}

function render() {
  const {sums, left} = totals();
  breakdown.replaceChildren();
  friends.forEach((person, i) => {
    const seat = people.children[i];
    seat.setAttribute('aria-pressed', String(person === active));
    seat.querySelector('span').textContent = money(sums[i]);
    const line = document.createElement('div');
    line.append(node('span',person.name), node('b',money(sums[i])));
    breakdown.append(line);
  });
  if (left) {
    const line = document.createElement('div');
    line.append(node('span','De împărțit'), node('b',money(left)));
    breakdown.append(line);
  }
  remove.hidden = active === friends[0];
  remove.setAttribute('aria-label', 'Scoate din exemplu pe ' + active.name);
  find('#instruction').textContent = remove.hidden ? 'Ce ai comandat?' : 'Ce a comandat ' + active.name + '?';
  find('#due').classList.toggle('pending', left > 0);
  find('#due').textContent = left ? 'Rămân ' + money(left) : 'Totul e împărțit';
}
function editor(open) {
  form.hidden = !open;
  add.setAttribute('aria-expanded', String(open));
  guest.value = '';
  guest.setCustomValidity('');
  if (open) guest.focus();
}
function showResults(open) {
  breakdown.hidden = !open;
  results.setAttribute('aria-expanded', String(open));
  results.textContent = open ? 'Ascunde rezultatul' : 'Vezi cât dă fiecare';
}

add.addEventListener('click', () => editor(form.hidden));
find('#cancel').addEventListener('click', () => { editor(false); add.focus(); });
form.addEventListener('keydown', e => {
  if (e.key === 'Escape') { editor(false); add.focus(); }
});
guest.addEventListener('input', () => guest.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = guest.value.trim().replace(/\s+/g,' ').normalize();
  if (!name || friends.some(p => p.name.toLocaleLowerCase('ro') === name.toLocaleLowerCase('ro'))) {
    guest.setCustomValidity(name ? 'Numele este deja la masă. Adaugă și o inițială.' : 'Scrie un nume.');
    guest.reportValidity();
    return;
  }
  active = {name, picks:new Set()};
  friends.push(active);
  editor(false);
  buildSeats();
  render();
  people.lastElementChild.focus({preventScroll:true});
  revealSeat(people.lastElementChild);
});
remove.addEventListener('click', () => {
  if (active === friends[0]) return;
  friends.splice(friends.indexOf(active), 1);
  active = friends[0];
  buildSeats();
  render();
  people.firstElementChild.focus();
});
dishes.forEach((dish, index) => dish.addEventListener('click', () => {
  const picks = active.picks;
  if (picks.has(index)) picks.delete(index);
  else picks.add(index);
  render();
}));
find('#reset').addEventListener('click', start);
results.addEventListener('click', () => {
  showResults(breakdown.hidden);
  if (!breakdown.hidden) breakdown.scrollIntoView({block:'nearest'});
});
find('#grand').textContent = money(prices.reduce((a,b) => a+b, 0));
start();
