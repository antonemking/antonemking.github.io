(() => {
  const panel = document.querySelector('#setup-prompt');
  const button = panel.querySelector('button');
  const label = button.querySelector('span');
  const prompt = panel.querySelector('code');
  const status = panel.querySelector('[role="status"]');
  let reset;

  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      label.textContent = 'Copied';
      reset = setTimeout(() => { label.textContent = 'Copy prompt'; }, 2000);
    } catch {
      button.hidden = true;
      status.textContent = 'Copy the selected prompt or open the plain text link above.';
      window.getSelection().selectAllChildren(prompt);
    }
  });
})();
