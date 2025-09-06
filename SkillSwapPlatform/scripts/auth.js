function login() {
  const email = document.getElementById('email').value;
  const pass = document.getElementById('password').value;
  if (email && pass) {
    localStorage.setItem('user', JSON.stringify({ email }));
    window.location.href = 'index.html';
  } else alert('Missing credentials');
}