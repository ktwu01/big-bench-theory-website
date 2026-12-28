(() => {
  const project = document.currentScript.dataset.project;
  const key = 'clarity-analytics-consent';
  const decision = () => {
    try { return window.localStorage.getItem(key); }
    catch { return null; }
  };

  const panel = document.createElement('section');
  panel.className = 'analytics-choice';
  panel.setAttribute('aria-label', 'Optional analytics');
  const text = document.createElement('p');
  text.textContent = 'Allow Microsoft Clarity to record how this site is used? ';
  const policy = document.createElement('a');
  policy.href = 'https://privacy.microsoft.com/privacystatement';
  policy.textContent = 'Microsoft Privacy Statement';
  text.append(policy);
  panel.append(text);

  const choose = value => {
    try { window.localStorage.setItem(key, value); }
    catch { return; }
    panel.hidden = true;
    if (value === 'allow') {
      start();
    } else if (window.clarity) {
      window.clarity('consentv2', {ad_Storage: 'denied', analytics_Storage: 'denied'});
      window.location.reload();
    }
  };

  function start() {
    if (window.clarity) return;
    window.clarity = (...args) => (window.clarity.q ||= []).push(args);
    window.clarity('consentv2', {ad_Storage: 'denied', analytics_Storage: 'granted'});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(project);
    document.head.append(script);
  }

  for (const [label, value] of [['Decline', 'deny'], ['Allow analytics', 'allow']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => choose(value));
    panel.append(button);
  }

  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'analytics-settings';
  control.textContent = 'Analytics settings';
  control.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) panel.querySelector('button').focus();
  });
  document.querySelector('footer')?.append(control);
  document.body.append(panel);
  panel.hidden = !!decision();
  if (decision() === 'allow') start();
})();
