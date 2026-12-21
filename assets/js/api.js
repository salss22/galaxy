window.PanelApi = {
  async request(path, options = {}) {
    const response = await fetch(path, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    let data = {};
    try { data = await response.json(); } catch (_) {}
    if (!response.ok) {
      const error = new Error(data.message || 'Não foi possível concluir agora.');
      error.status = response.status;
      error.data = data;
      throw error;
    }
    return data;
  },
};
