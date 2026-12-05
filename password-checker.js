// js/password-checker.js
(function () {
  var input = document.getElementById('pw');
  if (!input) return;
  var bar = document.getElementById('pwBar');
  var label = document.getElementById('pwLabel');
  var tips = document.getElementById('pwTips');

  function evaluate(pw) {
    var score = 0;
    var checks = [
      { ok: pw.length >= 8,  text: 'At least 8 characters' },
      { ok: pw.length >= 12, text: '12 or more characters (stronger)' },
      { ok: /[a-z]/.test(pw), text: 'Lowercase letters (a-z)' },
      { ok: /[A-Z]/.test(pw), text: 'Uppercase letters (A-Z)' },
      { ok: /[0-9]/.test(pw), text: 'Numbers (0-9)' },
      { ok: /[^A-Za-z0-9]/.test(pw), text: 'Special characters (!@#$...)' }
    ];
    if (pw.length >= 8)  score += 15;
    if (pw.length >= 12) score += 15;
    if (pw.length >= 16) score += 10;
    if (/[a-z]/.test(pw)) score += 10;
    if (/[A-Z]/.test(pw)) score += 15;
    if (/[0-9]/.test(pw)) score += 15;
    if (/[^A-Za-z0-9]/.test(pw)) score += 20;
    return { score: Math.min(score, 100), checks: checks };
  }

  input.addEventListener('input', function () {
    var pw = input.value;
    var result = evaluate(pw);
    var score = result.score;

    bar.style.width = score + '%';
    if (score < 40)      bar.style.background = 'var(--danger)';
    else if (score < 70) bar.style.background = 'var(--warning)';
    else                 bar.style.background = 'var(--success)';

    if (pw.length === 0) {
      label.textContent = '';
      tips.innerHTML = '';
      return;
    }
    if (score < 40)      label.textContent = 'Strength: Weak';
    else if (score < 70) label.textContent = 'Strength: Medium';
    else if (score < 90) label.textContent = 'Strength: Strong';
    else                 label.textContent = 'Strength: Very Strong';

    tips.innerHTML = '';
    result.checks.forEach(function (c) {
      var li = document.createElement('li');
      li.className = c.ok ? 'ok' : 'bad';
      li.textContent = (c.ok ? '✓ ' : '✗ ') + c.text;
      tips.appendChild(li);
    });
  });
})();