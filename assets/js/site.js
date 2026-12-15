/* Resume and portfolio pages. Three small conveniences; both pages work without this file.
   1. Resume: on a wide screen, a role marked data-open-wide starts unfolded. On a
      phone every role starts closed, so the whole line of roles is visible first.
   2. Resume: the "Expand all" button opens or closes every role in its section.
   3. Both: printing opens every role and every folded section first, so nothing
      is hidden on paper. */
(function () {
  if (window.matchMedia('(min-width: 46.01rem)').matches) {
    document.querySelectorAll('details[data-open-wide]').forEach(function (d) { d.open = true; });
  }
  document.querySelectorAll('[data-toggle-all]').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var items = Array.prototype.slice.call(btn.closest('section').querySelectorAll('details'));
      var open = items.some(function (d) { return !d.open; });
      items.forEach(function (d) { d.open = open; });
      btn.textContent = open ? 'Collapse all' : 'Expand all';
    });
  });
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });
})();
