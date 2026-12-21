const userLabel = document.getElementById('userLabel');
const welcomeTitle = document.getElementById('welcomeTitle');
const apiStatus = document.getElementById('apiStatus');

window.PanelApi.request('/api/auth/me')
  .then(({ user }) => {
    userLabel.textContent = `${user.displayName} · ${user.role === 'owner' ? 'dono' : user.role}`;
    welcomeTitle.textContent = `Olá, ${user.displayName}.`;
  })
  .catch(() => { window.location.href = '/login.html'; });

fetch('/api/health')
  .then((response) => response.json())
  .then((data) => {
    apiStatus.textContent = data.databaseConnected
      ? 'API online · Neon conectado'
      : 'API online · Neon ainda não conectado (confira DATABASE_URL na Vercel)';
  })
  .catch(() => { apiStatus.textContent = 'API não respondeu neste ambiente.'; });

document.getElementById('logoutButton').addEventListener('click', async () => {
  try { await window.PanelApi.request('/api/auth/logout', { method: 'POST', body: '{}' }); } catch (_) {}
  window.location.href = '/login.html';
});
