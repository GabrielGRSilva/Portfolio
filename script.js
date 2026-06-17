document.addEventListener('DOMContentLoaded', () => {

    // Alternância de Tema (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const iconSun  = document.getElementById('icon-sun');
    const iconMoon = document.getElementById('icon-moon');
    const body = document.body;

    // Preferência do modo da página salva no localStorage
    if (localStorage.getItem('portfolio-theme') === 'light') {
        body.classList.add('light-theme');
        iconSun.classList.add('hidden');
        iconMoon.classList.remove('hidden');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        const isLight = body.classList.contains('light-theme');
        iconSun.classList.toggle('hidden', isLight);
        iconMoon.classList.toggle('hidden', !isLight);
        localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    });

    // Efeito de fundo no cabeçalho ao rolar
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Validação do formulário e simulação de envio
    const contactForm = document.getElementById('contact-form');
    const modal = document.getElementById('success-modal');
    const closeModalBtn = document.querySelector('.close-modal');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Limpa possíveis erros anteriores
        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

        let isValid = true;

        const nome = document.getElementById('nome');
        if (nome.value.trim() === '') {
            isValid = false;
            nome.parentElement.classList.add('error');
        }

        // Valida E-mail com regex
        const email = document.getElementById('email');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            isValid = false;
            email.parentElement.classList.add('error');
        }

        const mensagem = document.getElementById('mensagem');
        if (mensagem.value.trim() === '') {
            isValid = false;
            mensagem.parentElement.classList.add('error');
        }

        // Se válido: limpa o formulário e exibe o modal de confirmação
        if (isValid) {
            contactForm.reset();
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('show'), 10);
        }
    });

    // Fecha o modal
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => modal.style.display = 'none', 300);
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Fecha ao clicar fora do modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

});
