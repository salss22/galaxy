const form = document.getElementById('setupForm');
const errorBox = document.getElementById('setupError');
const status = document.getElementById('setupStatus');

window.PanelApi.request('/api/auth/setup')
  .then((data) => {
    status.textContent = data.setupAvailable
      ? 'Liberado: crie agora o login do dono. Depois disso, esta tela se fecha.'
      : 'A criação já foi concluída ou o token de instalação não está configurado na Vercel. Use a tela de login.';
    form.querySelector('button[type="submit"]').disabled = !data.setupAvailable;
  })
  .catch(() => {
    status.textContent = 'Não consegui verificar o banco. Confira DATABASE_URL na Vercel e tente de novo.';
  });

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Criando login…';
  try {
    const data = new FormData(form);
    await window.PanelApi.request('/api/auth/setup', {
      method: 'POST',
      body: JSON.stringify({
        displayName: data.get('displayName'),
        username: data.get('username'),
        password: data.get('password'),
        bootstrapToken: data.get('bootstrapToken'),
      }),
    });
    window.location.href = '/dashboard.html';
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
    button.disabled = false;
    button.textContent = 'Criar login e entrar';
  }
});
