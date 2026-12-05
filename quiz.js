// js/quiz.js
(function () {
  var container = document.getElementById('quizContainer');
  if (!container) return;

  var questions = [
    { q: 'What should you do if you receive an email asking for your password?',
      options: ['Reply with your password', 'Delete and report it — never share your password', 'Forward it to friends', 'Click the link to verify'],
      answer: 1 },
    { q: 'Which is the strongest password?',
      options: ['password123', 'mike2005', 'T7#kLp!9vQ@2', 'iloveyou'],
      answer: 2 },
    { q: 'What is phishing?',
      options: ['A type of antivirus', 'A scam that tricks you into revealing information', 'A strong password method', 'A social media platform'],
      answer: 1 },
    { q: 'What does HTTPS indicate on a website?',
      options: ['The site is popular', 'The connection is encrypted', 'The site is free', 'The site is government-owned'],
      answer: 1 },
    { q: 'What is malware?',
      options: ['Software designed to harm devices or steal data', 'A type of hardware', 'A safe browser extension', 'A password manager'],
      answer: 0 },
    { q: 'Is it safe to reuse the same password on multiple sites?',
      options: ['Yes, it is convenient', 'Only for email', 'No — one breach can expose all accounts', 'Yes, if it is long'],
      answer: 2 },
    { q: 'What is two-factor authentication (2FA)?',
      options: ['Using two passwords', 'A second verification step beyond your password', 'Logging in twice', 'A type of firewall'],
      answer: 1 },
    { q: 'What should you do before clicking a link in a suspicious message?',
      options: ['Click immediately', 'Hover to preview the URL and verify the sender', 'Reply asking if it is real', 'Forward it'],
      answer: 1 },
    { q: 'What is social engineering?',
      options: ['Building social networks', 'Manipulating people into revealing information', 'Coding social apps', 'A type of encryption'],
      answer: 1 },
    { q: 'What is the safest action when using public Wi-Fi?',
      options: ['Do online banking freely', 'Avoid sensitive logins or use a VPN', 'Share the password with everyone', 'Disable your firewall'],
      answer: 1 }
  ];

  var form = document.getElementById('quizForm');
  var resultEl = document.getElementById('quizResult');

  questions.forEach(function (item, i) {
    var block = document.createElement('div');
    block.className = 'quiz-q';
    block.dataset.index = i;
    var h = document.createElement('h3');
    h.textContent = (i + 1) + '. ' + item.q;
    block.appendChild(h);
    item.options.forEach(function (opt, j) {
      var label = document.createElement('label');
      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'q' + i;
      radio.value = j;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(opt));
      block.appendChild(label);
    });
    container.appendChild(block);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var score = 0;
    questions.forEach(function (item, i) {
      var block = container.querySelector('.quiz-q[data-index="' + i + '"]');
      var selected = form.querySelector('input[name="q' + i + '"]:checked');
      block.classList.remove('correct', 'wrong');
      if (selected && parseInt(selected.value, 10) === item.answer) {
        score++;
        block.classList.add('correct');
      } else {
        block.classList.add('wrong');
      }
    });
    resultEl.textContent = 'You scored ' + score + ' out of ' + questions.length +
      ' (' + Math.round((score / questions.length) * 100) + '%). ' +
      (score >= 8 ? 'Excellent work!' : score >= 5 ? 'Good job — review the missed topics.' : 'Keep learning — check the Safety Guides and Glossary.');
    resultEl.classList.add('show');
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();