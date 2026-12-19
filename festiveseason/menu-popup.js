(function () {
  var pairs = [
    { button: 'nye-menu-open', dialog: 'nye-menu-dialog' },
    { button: 'xmas-menu-open', dialog: 'xmas-menu-dialog' }
  ];
  pairs.forEach(function (p) { setup(p.button, p.dialog); });

  function setup(buttonId, dialogId) {
  var dialog = document.getElementById(dialogId);
  var openBtn = document.getElementById(buttonId);
  if (!dialog || !openBtn || typeof dialog.showModal !== 'function') return;
  var frame = dialog.querySelector('iframe');
  var closeBtn = dialog.querySelector('.menu-popup-close');

  // Size the frame to the menu card so the popup shows no empty space.
  function fit() {
    var doc = frame.contentDocument;
    if (!doc) return;
    var card = doc.querySelector('.wrap') || doc.body;
    var h = Math.ceil(card.getBoundingClientRect().bottom) + 12;
    frame.style.height = Math.min(h, Math.floor(window.innerHeight * 0.92)) + 'px';
  }

  var watching = false;
  function watch() {
    var doc = frame.contentDocument;
    if (!doc || watching || typeof ResizeObserver === 'undefined') return;
    var card = doc.querySelector('.wrap') || doc.body;
    new ResizeObserver(fit).observe(card);
    watching = true;
  }

  frame.addEventListener('load', function () { watch(); fit(); });
  openBtn.addEventListener('click', function () { dialog.showModal(); fit(); watch(); });
  closeBtn.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });
  window.addEventListener('resize', fit);
  // The frame may already be loaded by the time this script runs.
  if (frame.contentDocument && frame.contentDocument.readyState === 'complete') { watch(); fit(); }
  }
})();
