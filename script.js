document.addEventListener('DOMContentLoaded', () => {
    
    //Alternância de Tema (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const iconSun = document.getElementById('icon-sun');
    const iconMoon = document.getElementById('icon-moon');
    const body = document.body;

    //Verificar preferência salva no localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        iconSun.classList.add('hidden');
        iconMoon.classList.remove('hidden');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        
        // Alternar Ícones
        if (body.classList.contains('light-theme')) {
            iconSun.classList.add('hidden');
            iconMoon.classList.remove('hidden');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            iconSun.classList.remove('hidden');
            iconMoon.classList.add('hidden');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    //Efeito de Navbar no Scroll
    const header = document.getElementById('header');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fechar menu mobile ao clicar num link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    //Validação de Formulário e Simulação de Envio
    const contactForm = document.getElementById('contact-form');
    const modal = document.getElementById('success-modal');
    const closeModalBtn = document.querySelector('.close-modal');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Resetar erros
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach(group => group.classList.remove('error'));

        let isValid = true;

        // Validar Nome
        const nome = document.getElementById('nome');
        if (nome.value.trim() === '') {
            isValid = false;
            nome.parentElement.classList.add('error');
        }

        //Validar Email com Regex
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '' || !emailRegex.test(email.value.trim())) {
            isValid = false;
            email.parentElement.classList.add('error');
        }

        const mensagem = document.getElementById('mensagem');
        if (mensagem.value.trim() === '') {
            isValid = false;
            mensagem.parentElement.classList.add('error');
        }

        //Se tudo estiver válido, simula o envio
        if (isValid) {
            contactForm.reset();
            
            // Mostrar Modal de Sucesso
            modal.style.display = 'flex';
            // Timeout para permitir a transição CSS
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        }
    });

    // Fechar Modal
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Deixa fechar Modal clicando fora dele
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

});
