(function () {
  var dialog = document.getElementById('nye-menu-dialog');
  var openBtn = document.getElementById('nye-menu-open');
  if (!dialog || !openBtn || typeof dialog.showModal !== 'function') return;
  var closeBtn = dialog.querySelector('.menu-popup-close');
  openBtn.addEventListener('click', function () { dialog.showModal(); });
  closeBtn.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });
})();
