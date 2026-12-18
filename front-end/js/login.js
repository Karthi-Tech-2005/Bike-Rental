const form = document.getElementById('loginForm');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const button = form.querySelector('button[type="submit"], .login-btn');
  if (!email || !password) { alert('Enter your email and password.'); return; }
  if (button) { button.disabled = true; button.textContent = 'Signing in…'; }
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Unable to sign in.');
    if (data.user?.role !== 'CUSTOMER') throw new Error('Use the administrator sign-in page for admin accounts.');
    localStorage.setItem('rideeaseToken', data.token);
    localStorage.setItem('rideeaseUser', JSON.stringify(data.user));
    const pendingBikeId = new URLSearchParams(window.location.search).get('bookBike');
    location.href = pendingBikeId
      ? '/?bookBike=' + encodeURIComponent(pendingBikeId)
      : '/';
  } catch (error) { alert(error.message); }
  finally { if (button) { button.disabled = false; button.textContent = 'Login'; } }
});
