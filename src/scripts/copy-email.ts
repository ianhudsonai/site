async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy when clipboard API is unavailable or blocked.
    }
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    const exec = Reflect.get(document, 'execCommand');
    const ok = typeof exec === 'function' ? Boolean(Reflect.apply(exec, document, ['copy'])) : false;
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-copy-email]')];

for (const btn of buttons) {
  let timer: number | undefined;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.copyEmail;
    if (!email) return;

    const ok = await copyText(email);
    if (!ok) return;

    const defaultLabel = btn.dataset.labelDefault ?? btn.textContent ?? 'Copy email';
    const copiedLabel = btn.dataset.labelCopied ?? 'Copied ✓';

    btn.textContent = copiedLabel;
    btn.dataset.copied = 'true';

    if (timer !== undefined) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.textContent = defaultLabel;
      delete btn.dataset.copied;
    }, 2200);
  });
}
