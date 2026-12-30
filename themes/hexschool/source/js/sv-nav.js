(() => {
  const bar = document.querySelector('.sv-header');
  const toggle = bar.querySelector('.sv-toggle');
  const buttons = [...bar.querySelectorAll('.sv-expand')];
  const mobile = matchMedia('(max-width: 1000px)');
  function expand(active) {
    buttons.forEach(b => b.setAttribute('aria-expanded', String(b === active)));
  }
  function close() {
    toggle.setAttribute('aria-expanded', 'false');
    expand(null);
  }
  toggle.onclick = () => toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  for (const button of buttons) {
    button.onclick = event => {
      const hover = event.pointerType === 'mouse' && button.matches(':hover');
      expand(!hover && button.getAttribute('aria-expanded') === 'true' ? null : button);
    };
    button.parentNode.onpointerenter = e => {
      if (!mobile.matches && e.pointerType === 'mouse') expand(button);
    };
    button.parentNode.onpointerleave = e => {
      if (e.pointerType === 'mouse' && !button.nextElementSibling.contains(document.activeElement)) expand(null);
    };
  }
  document.addEventListener('click', e => {
    if (!bar.contains(e.target) || e.target.closest('a')) close();
  });
  document.addEventListener('focusin', e => {
    if (!bar.contains(e.target)) close();
    else if (!e.target.closest('.sv-item')?.contains(bar.querySelector('.sv-expand[aria-expanded=true]'))) expand(null);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = bar.querySelector('button[aria-expanded=true]');
    close();
    open?.focus();
  });
  const assistant = bar.querySelector('.sv-assistant');
  if (assistant && window.AvatarWidget) {
    assistant.hidden = false;
    assistant.onclick = () => {
      close();
      window.AvatarWidget.open();
    };
  }
  mobile.addEventListener('change', close);
})();
