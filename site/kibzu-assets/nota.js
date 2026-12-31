'use strict';
const bill = document.querySelector('#bill');
function total() {
  const values = Array.from(bill.querySelectorAll('input:checked'), item => Number(item.value));
  bill.querySelector('output').value = values.reduce((sum, item) => sum + item, 0) + ' lei';
}
bill.addEventListener('change', total);
window.addEventListener('pageshow', total);
total();
