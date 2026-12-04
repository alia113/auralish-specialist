/* auralish — أخصائية العناية: widget loader
   Paste this one line into your site (Lovable → add a custom script / HTML embed):
   <script src="https://alia113.github.io/auralish-specialist/embed.js" defer></script>
   Optional attributes on the same tag:
     data-side="right" (default) or "left"
     data-bottom="20" (px from bottom)
     data-open="1" to start open
*/
(function () {
  if (window.__auralishWidgetLoaded) return;
  window.__auralishWidgetLoaded = true;

  var script = document.currentScript || (function () {
    var s = document.getElementsByTagName('script');
    return s[s.length - 1];
  })();

  var BASE = 'https://alia113.github.io/auralish-specialist/';
  var side = (script && script.getAttribute('data-side')) || 'right';
  var bottom = parseInt((script && script.getAttribute('data-bottom')) || '20', 10);
  var startOpen = script && script.getAttribute('data-open') === '1';

  var isNarrow = function () { return window.innerWidth < 520; };

  function build() {
    if (document.getElementById('auralish-widget-root')) return;

    var root = document.createElement('div');
    root.id = 'auralish-widget-root';
    root.setAttribute('dir', 'rtl');

    var frame = document.createElement('iframe');
    frame.title = 'أخصائية العناية من auralish';
    frame.src = BASE + '?embed=1';
    frame.setAttribute('allow', 'microphone');
    frame.setAttribute('loading', 'lazy');
    frame.style.cssText = [
      'position:fixed', 'z-index:2147483000', 'border:0', 'background:transparent',
      'box-shadow:0 18px 50px rgba(59,42,30,.28)', 'border-radius:22px',
      'width:390px', 'height:620px', 'max-height:calc(100dvh - 120px)',
      'display:none', 'overflow:hidden'
    ].join(';');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'اسألي الأخصائية');
    btn.innerHTML = '<span style="font-size:20px;line-height:1">✦</span>' +
      '<span style="font:600 13.5px/1 "SF Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif">اسألي الأخصائية</span>';
    btn.style.cssText = [
      'position:fixed', 'z-index:2147483001', 'display:inline-flex', 'align-items:center', 'gap:8px',
      'padding:12px 16px', 'border-radius:999px', 'border:1px solid #d8c4a4', 'cursor:pointer',
      'background:#3b2a1e', 'color:#fdf7ec', 'box-shadow:0 10px 26px rgba(59,42,30,.28)'
    ].join(';');

    function place() {
      var b = bottom + 'px';
      if (isNarrow()) {
        frame.style.width = 'calc(100vw - 24px)';
        frame.style.height = 'calc(100dvh - 130px)';
        frame.style.left = '12px';
        frame.style.right = '12px';
        frame.style.bottom = '84px';
        btn.style.bottom = '18px';
        btn.style[side] = '16px';
        btn.style[side === 'right' ? 'left' : 'right'] = 'auto';
      } else {
        frame.style.width = '390px';
        frame.style.height = '620px';
        frame.style[side] = '20px';
        frame.style[side === 'right' ? 'left' : 'right'] = 'auto';
        frame.style.bottom = (b === '20px' ? '88px' : (bottom + 68) + 'px');
        btn.style[side] = '20px';
        btn.style[side === 'right' ? 'left' : 'right'] = 'auto';
        btn.style.bottom = b;
      }
    }

    var open = false;
    function show(on) {
      open = on;
      frame.style.display = on ? 'block' : 'none';
      btn.querySelector('span:last-child').textContent = on ? 'إغلاق' : 'اسألي الأخصائية';
      if (on) frame.focus();
    }

    btn.addEventListener('click', function () { show(!open); });
    window.addEventListener('message', function (e) {
      if (e && e.data && e.data.auralishWidget === 'close') show(false);
    });
    window.addEventListener('resize', place);

    root.appendChild(frame);
    root.appendChild(btn);
    document.body.appendChild(root);
    place();
    if (startOpen) show(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
