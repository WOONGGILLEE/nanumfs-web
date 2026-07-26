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

/* 콘텐츠 보호 — 우클릭 금지 · 이미지 드래그/저장 방지 */
(function () {
  if (window.__nlGuard) return;
  window.__nlGuard = true;
  // 우클릭(컨텍스트 메뉴) 금지 — 단, 입력창에서는 허용(붙여넣기 등)
  document.addEventListener('contextmenu', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    e.preventDefault();
  });
  // 이미지 드래그로 저장 방지
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.preventDefault();
  });
  // 텍스트 선택(드래그) 방지 — 입력창은 예외
  function isEditable(t) {
    return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  }
  document.addEventListener('selectstart', function (e) {
    if (isEditable(e.target)) return;
    e.preventDefault();
  });
  // 복사·소스보기·개발자도구 단축키 차단
  document.addEventListener('keydown', function (e) {
    if (isEditable(e.target)) return;
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (k === 'c' || k === 'x' || k === 'a' || k === 's' || k === 'u' || k === 'p')) {
      e.preventDefault();
      return;
    }
    if (k === 'f12') { e.preventDefault(); return; }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) {
      e.preventDefault();
    }
  });
  // 복사 이벤트 자체도 차단
  document.addEventListener('copy', function (e) {
    if (isEditable(e.target)) return;
    e.preventDefault();
  });
})();
