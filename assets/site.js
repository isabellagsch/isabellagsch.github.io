document.querySelectorAll('.abstract-toggle').forEach(button => { button.addEventListener('click', () => { const expanded = button.getAttribute('aria-expanded') === 'true'; button.setAttribute('aria-expanded', String(!expanded)); button.textContent = expanded ? '+ Abstract' : '− Abstract'; document.getElementById(button.getAttribute('aria-controls')).hidden = expanded; }); });

// Track outbound link and email clicks in GoatCounter
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href]');
  if (!a || !window.goatcounter || !window.goatcounter.count) return;
  var external = a.protocol.indexOf('http') === 0 && a.hostname !== location.hostname;
  var email = a.protocol === 'mailto:';
  if (!external && !email) return;
  window.goatcounter.count({
    path: email ? 'email-click' : 'out: ' + a.href,
    title: a.textContent.trim().slice(0, 80),
    event: true
  });
});
