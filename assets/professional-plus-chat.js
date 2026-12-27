(() => {
  'use strict';
  if (document.getElementById('pp-assistant-embed') || document.getElementById('pp-assistant-launcher')) return;
  const script = document.createElement('script');
  script.id = 'pp-assistant-embed';
  script.src = 'https://visitor-signal-greeting-guide.lovable.app/embed.js';
  script.defer = true;
  const load = () => document.body.appendChild(script);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load, { once: true });
  else load();
})();
