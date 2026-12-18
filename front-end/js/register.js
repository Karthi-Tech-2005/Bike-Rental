const form = document.getElementById('registerForm');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;
  const terms = document.getElementById('terms');
  if (!fullName || !email || !phone || !address) { alert('Complete all required fields.'); return; }
  if (password.length < 10 || password.length > 72) { alert('Password must contain 10–72 characters.'); return; }
  if (password !== confirm) { alert('Passwords do not match.'); return; }
  if (terms && !terms.checked) { alert('Accept the terms to continue.'); return; }
  const button = form.querySelector('button[type="submit"], .register-btn');
  if (button) { button.disabled = true; button.textContent = 'Creating account…'; }
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, phone, address, password })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'Unable to create account.');
    localStorage.setItem('rideeaseToken', data.token);
    localStorage.setItem('rideeaseUser', JSON.stringify(data.user));
    location.href = '/';
  } catch (error) { alert(error.message); }
  finally { if (button) { button.disabled = false; button.textContent = 'Create Account'; } }
});
