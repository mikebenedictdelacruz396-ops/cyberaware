// js/glossary.js
(function () {
  var list = document.getElementById('glossaryList');
  if (!list) return;
  var search = document.getElementById('glossarySearch');
  var noResults = document.getElementById('noResults');

  var terms = [
    { t: 'Phishing', d: 'A scam that tricks you into revealing passwords or personal information by pretending to be a trusted source.' },
    { t: 'Malware', d: 'Any software designed to harm, spy on, or take control of a device.' },
    { t: 'Virus', d: 'A type of malware that attaches to files and spreads when those files are opened.' },
    { t: 'Ransomware', d: 'Malware that locks your files and demands payment to unlock them.' },
    { t: 'Spyware', d: 'Software that secretly monitors your activity and steals information.' },
    { t: 'Trojan', d: 'Malware disguised as legitimate software to trick users into installing it.' },
    { t: 'Firewall', d: 'A security barrier that monitors and controls incoming and outgoing network traffic.' },
    { t: 'VPN', d: 'Virtual Private Network — encrypts your connection for privacy, especially on public Wi-Fi.' },
    { t: 'Two-Factor Authentication (2FA)', d: 'A second verification step (like a code or app approval) in addition to your password.' },
    { t: 'Encryption', d: 'The process of scrambling data so only authorized people can read it.' },
    { t: 'Password Manager', d: 'A tool that stores and generates strong, unique passwords for every account.' },
    { t: 'Social Engineering', d: 'Manipulating people psychologically to reveal confidential information.' },
    { t: 'Keylogger', d: 'Software or hardware that records every keystroke to capture passwords and messages.' },
    { t: 'Botnet', d: 'A network of infected devices controlled remotely to launch attacks.' },
    { t: 'Spoofing', d: 'Faking an identity — such as an email address or website — to appear trustworthy.' },
    { t: 'DDoS', d: 'Distributed Denial of Service — flooding a service with traffic to make it unavailable.' },
    { t: 'Zero-day', d: 'A vulnerability with no available fix yet, exploited before developers patch it.' },
    { t: 'Adware', d: 'Software that displays unwanted advertisements and may track your activity.' }
  ];

  function render(filter) {
    var f = (filter || '').toLowerCase();
    list.innerHTML = '';
    var shown = 0;
    terms.forEach(function (item) {
      if (item.t.toLowerCase().indexOf(f) === -1 && item.d.toLowerCase().indexOf(f) === -1) return;
      shown++;
      var wrap = document.createElement('div');
      wrap.className = 'glossary-item';
      var dt = document.createElement('dt');
      dt.textContent = item.t;
      var dd = document.createElement('dd');
      dd.textContent = item.d;
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      list.appendChild(wrap);
    });
    noResults.style.display = shown === 0 ? 'block' : 'none';
  }

  render('');
  search.addEventListener('input', function () { render(search.value); });
})();