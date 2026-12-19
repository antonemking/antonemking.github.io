(() => {
  const panel = document.querySelector('#setup-prompt');
  const button = panel.querySelector('button');
  const prompt = panel.querySelector('.grimace-prompt-text');
  const status = panel.querySelector('[role="status"]');
  let reset;

  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      button.textContent = 'Copied';
      reset = setTimeout(() => { button.textContent = 'Copy prompt'; }, 2000);
    } catch {
      panel.querySelector('details').open = true;
      button.textContent = 'Copy prompt';
      status.textContent = 'Copy the selected text or open the plain text link below.';
      window.getSelection().selectAllChildren(prompt);
    }
  });
})();
