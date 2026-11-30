// Section headings copy a link to their section when clicked. Hovering shows
// a copy icon after the heading; a successful copy fills the icon and shows
// "Link copied" for a moment. Without clipboard access the click falls
// through to a normal #anchor jump.
document.querySelectorAll('a.section-link').forEach(function (link) {
  var icon = document.createElement('span');
  icon.className = 'ph ph-copy section-copy';
  icon.setAttribute('aria-hidden', 'true');
  link.append(icon);
  link.title = 'Copy link to this section';
});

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
