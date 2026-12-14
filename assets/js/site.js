/* Resume page only. Two small conveniences; the timeline works without this file.
   1. The "Expand all" button opens or closes every role in its section.
   2. Printing opens every role first, so nothing is hidden on paper. */
(function () {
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
