const form = document.getElementById('contact-form');
const button = form.querySelector('[type="submit"]');
const status = document.getElementById('contact-status');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    status.textContent = 'Simulação concluída. Nenhuma mensagem foi enviada.';
});
button.disabled = false;
