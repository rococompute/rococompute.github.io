// Clicking a section heading copies a link to that section.
// Without clipboard access the click falls through to a normal #anchor jump.
document.addEventListener('click', function (event) {
  var link = event.target.closest('a.section-link');
  if (!link || !navigator.clipboard) return;
  event.preventDefault();
  var url = location.origin + location.pathname + link.getAttribute('href');
  navigator.clipboard.writeText(url).then(function () {
    link.dataset.copied = '';
    clearTimeout(link.copiedTimer);
    link.copiedTimer = setTimeout(function () { delete link.dataset.copied; }, 1500);
  }, function () {
    location.hash = link.getAttribute('href');
  });
});
