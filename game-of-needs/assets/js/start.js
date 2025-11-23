document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const evaluationButtons = document.querySelectorAll('.btn-evaluation');

    evaluationButtons.forEach(button => {
      button.addEventListener('click', (event) => {
        event.preventDefault();

        if (!loginForm.checkValidity()) {
          loginForm.reportValidity();
          return;
        }

        const user = {
          name: document.getElementById('name').value,
          city: document.getElementById('city').value,
          email: document.getElementById('email').value,
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = event.currentTarget.href;
      });
    });
  });