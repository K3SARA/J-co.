/* Christmas: Santa's sleigh with reindeer flying across the page.
   Decorative only (pointer-events: none, aria-hidden). Remove the
   <script src="assets/christmas-sleigh.js"> tags to turn it off. */
(function () {
  if (document.getElementById('xmas-sleigh')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var deer = function (x, y, nose) {
    return (
      '<g transform="translate(' + x + ' ' + y + ')">' +
        '<g class="xmas-legs" stroke="#6b4423" stroke-width="3" stroke-linecap="round">' +
          '<path d="M44 40 L56 50 M42 41 L52 54 M16 40 L4 48 M18 42 L8 54"/>' +
        '</g>' +
        '<ellipse cx="30" cy="35" rx="20" ry="10" fill="#8b5a2b"/>' +
        '<ellipse cx="30" cy="39" rx="13" ry="5" fill="#b07a45"/>' +
        '<ellipse cx="10" cy="30" rx="4" ry="3" fill="#f5efe6"/>' +
        '<path d="M42 30 L51 15 L58 18 L50 35 Z" fill="#8b5a2b"/>' +
        '<ellipse cx="59" cy="16" rx="9" ry="5" fill="#8b5a2b"/>' +
        '<path d="M52 11 L47 5 L55 9 Z" fill="#6b4423"/>' +
        '<circle cx="58" cy="13" r="1.3" fill="#111"/>' +
        '<path d="M54 10 L49 -1 M51 4 L45 1 M57 10 L61 -1 M59 4 L65 1" stroke="#5a3a1a" stroke-width="2" stroke-linecap="round" fill="none"/>' +
        '<circle cx="68" cy="17" r="2.8" fill="' + nose + '"' + (nose === '#ff2a2a' ? ' class="xmas-nose"' : '') + '/>' +
        '<path d="M22 27 Q30 31 38 27" stroke="#c8102e" stroke-width="3" fill="none"/>' +
        '<circle cx="30" cy="30" r="2" fill="#f4c542"/>' +
      '</g>'
    );
  };

  var svg =
    '<svg viewBox="-20 -16 330 96" xmlns="http://www.w3.org/2000/svg">' +
      // sparkle trail
      '<g fill="#fff6c8">' +
        '<circle class="xmas-spark" cx="-4" cy="58" r="2"/>' +
        '<circle class="xmas-spark" cx="-14" cy="50" r="1.4" style="animation-delay:.4s"/>' +
        '<circle class="xmas-spark" cx="-10" cy="66" r="1.2" style="animation-delay:.8s"/>' +
        '<circle class="xmas-spark" cx="2" cy="44" r="1.1" style="animation-delay:1.2s"/>' +
      '</g>' +
      // reins
      '<path d="M76 26 Q120 36 160 44 L235 40" stroke="#f4c542" stroke-width="1.3" fill="none"/>' +
      deer(130, 9, '#3a2614') +
      deer(205, 5, '#ff2a2a') +
      // gift sack + presents
      '<path d="M14 32 Q10 6 30 4 Q44 6 40 32 Z" fill="#6b4f2a"/>' +
      '<rect x="22" y="18" width="14" height="14" rx="1.5" fill="#1f8a4c"/>' +
      '<rect x="27.5" y="18" width="3" height="14" fill="#f4c542"/>' +
      // Santa
      '<ellipse cx="56" cy="24" rx="14" ry="13" fill="#d42a2a"/>' +
      '<rect x="43" y="25" width="26" height="4" fill="#1a1a1a"/>' +
      '<rect x="53" y="24.5" width="5" height="5" fill="#f4c542"/>' +
      '<path d="M62 22 L76 26" stroke="#d42a2a" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="77" cy="26" r="2.6" fill="#1a1a1a"/>' +
      '<circle cx="58" cy="6" r="7" fill="#f2c9a0"/>' +
      '<path d="M51 7 Q52 20 58 19 Q65 20 66 7 Q62 11 58 10 Q54 11 51 7 Z" fill="#fff"/>' +
      '<circle cx="61" cy="5" r="1" fill="#222"/>' +
      '<path d="M50 1 Q55 -14 70 -6 L66 1 Z" fill="#d42a2a"/>' +
      '<rect x="49" y="-1" width="19" height="4" rx="2" fill="#fff"/>' +
      '<circle cx="71" cy="-5" r="2.6" fill="#fff"/>' +
      // sleigh
      '<path d="M8 50 Q6 30 24 30 L82 30 Q98 30 97 44 L92 60 L20 60 Q8 60 8 50 Z" fill="#c8102e" stroke="#f4c542" stroke-width="2"/>' +
      '<path d="M18 42 Q50 48 88 40" stroke="#f4c542" stroke-width="1.5" fill="none"/>' +
      '<path d="M26 60 L26 72 M82 60 L82 72" stroke="#f4c542" stroke-width="2.5"/>' +
      '<path d="M2 72 L96 72 Q110 72 107 61" stroke="#f4c542" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  var css =
    '#xmas-sleigh{position:fixed;top:16vh;left:0;width:280px;z-index:25;pointer-events:none;' +
      'animation:xmas-fly 32s linear 1.5s infinite;transform:translate3d(-340px,0,0);will-change:transform}' +
    '#xmas-sleigh .xmas-bob{animation:xmas-bob 2.2s ease-in-out infinite alternate;' +
      'filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}' +
    '#xmas-sleigh svg{display:block;width:100%;height:auto;overflow:visible}' +
    '#xmas-sleigh .xmas-legs{transform-box:fill-box;transform-origin:center;animation:xmas-gallop .45s ease-in-out infinite alternate}' +
    '#xmas-sleigh .xmas-nose{animation:xmas-glow 1s ease-in-out infinite alternate}' +
    '#xmas-sleigh .xmas-spark{transform-box:fill-box;transform-origin:center;animation:xmas-twinkle 1.6s ease-in-out infinite}' +
    '@keyframes xmas-fly{' +
      '0%{transform:translate3d(-340px,0,0)}' +
      '25%{transform:translate3d(calc(25vw - 85px),36px,0)}' +
      '50%{transform:translate3d(calc(50vw - 170px),-10px,0)}' +
      '72%{transform:translate3d(calc(100vw + 40px),24px,0)}' +
      '100%{transform:translate3d(calc(100vw + 40px),24px,0)}}' +
    '@keyframes xmas-bob{from{transform:translateY(-6px) rotate(-2deg)}to{transform:translateY(6px) rotate(1.5deg)}}' +
    '@keyframes xmas-gallop{from{transform:scaleY(1)}to{transform:scaleY(.8) skewX(-8deg)}}' +
    '@keyframes xmas-glow{from{opacity:.7}to{opacity:1;filter:drop-shadow(0 0 4px #ff2a2a)}}' +
    '@keyframes xmas-twinkle{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}' +
    '@media (max-width:640px){#xmas-sleigh{width:180px;top:12vh}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement('div');
  wrap.id = 'xmas-sleigh';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = '<div class="xmas-bob">' + svg + '</div>';
  document.body.appendChild(wrap);
})();
