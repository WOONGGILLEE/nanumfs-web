/* 나눔라이프 공통 스크립트 — 갤러리 라이트박스(클릭 확대) */
(function () {
  if (window.__nlLightbox) return;
  window.__nlLightbox = true;

  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<span class="lb-close" aria-label="닫기">&times;</span><img alt=""><div class="lb-cap"></div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('.lb-cap');

  function open(src, alt) {
    lbImg.src = src;
    lbCap.textContent = alt || '';
    lb.classList.add('on');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.classList.remove('on');
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.gal-item img, .doc-2 img, .doc-img img, .lb-zoom');
    if (!t) return;
    e.preventDefault();
    var cap = '';
    var item = t.closest('.gal-item');
    if (item && item.querySelector('.cap')) cap = item.querySelector('.cap').textContent;
    else cap = t.alt || '';
    open(t.currentSrc || t.src, cap);
  });
})();
