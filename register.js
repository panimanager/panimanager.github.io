// The sample register: today's row and the sentence follow the buttons.
(function () {
  var reg = document.getElementById('reg');
  if (!reg) return;
  var words = JSON.parse(reg.dataset.words);
  var ur = reg.dataset.lang === 'ur';
  // Rs 600 owed and 3 bottles held before today, at Rs 100 a bottle.
  var v = { d: 3, r: 1, p: 200 };
  function money(n) {
    var s = n.toLocaleString('en-US');
    return ur ? s + ' روپے' : 'Rs ' + s;
  }
  function show() {
    var owes = 600 + v.d * 100 - v.p;
    var held = 3 + v.d - v.r;
    var cells = { d: v.d, r: v.r, p: v.p, b: owes };
    Object.keys(cells).forEach(function (k) {
      reg.querySelector('[data-o="' + k + '"]').textContent = cells[k].toLocaleString('en-US');
    });
    reg.querySelectorAll('.step').forEach(function (s) {
      var k = s.dataset.k;
      s.querySelector('output').textContent = v[k].toLocaleString('en-US');
      s.querySelector('[data-d="-1"]').disabled = v[k] === 0;
      s.querySelector('[data-d="1"]').disabled = k === 'r' ? held === 0 : v[k] >= (k === 'p' ? 3000 : 20);
    });
    var parts = owes === 0 ? [words.result_clear + ' ']
      : owes > 0 ? [words.result[0] + ' ', { b: money(owes) }, ' ' + words.result[1] + ' ']
      : [words.result_adv + ' ', { b: money(-owes) }, ' ' + words.result_adv2 + ' '];
    parts.push({ b: String(held) }, ' ' + (!ur && held === 1 ? 'bottle.' : words.result[2]));
    var sum = reg.querySelector('.sum');
    sum.textContent = '';
    parts.forEach(function (x) {
      if (typeof x === 'string') return sum.append(x);
      var b = document.createElement('strong');
      b.textContent = x.b;
      sum.append(b);
    });
  }
  reg.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-d]');
    if (!b) return;
    var k = b.closest('.step').dataset.k;
    v[k] = Math.max(0, v[k] + Number(b.dataset.d) * (k === 'p' ? 100 : 1));
    // Nobody can return more bottles than they have.
    v.r = Math.min(v.r, 3 + v.d);
    show();
  });
  show();
})();
