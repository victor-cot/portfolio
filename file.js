// Interações principais do portfólio
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const header = document.getElementById('Cabecalho');
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const sections = document.querySelectorAll('.secao');
    const inicioSection = document.getElementById('Inicio');
    const headerOffset = header ? header.offsetHeight : 80;

    // Navegação suave com compensação do cabeçalho
    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') {
                return;
            }

            const targetSection = document.querySelector(targetId);
            if (!targetSection) {
                return;
            }

            event.preventDefault();

            const topPosition = targetSection.offsetTop - headerOffset + 1;
            window.scrollTo({
                top: topPosition,
                behavior: 'smooth'
            });
        });
    });

    // Atualiza link ativo conforme a rolagem
    const updateActiveLink = () => {
        let currentSection = '';
        const scrollPosition = window.pageYOffset + headerOffset + 1;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
        });
    };

    const applyParallax = () => {
        if (!inicioSection) return;
        inicioSection.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
    };

    const handleScroll = () => {
        updateActiveLink();
        applyParallax();
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Animações de entrada com IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.tecnologia-item, .projeto-card, .sobre-texto, .contato-info, .contato-form');
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // Alternância de tema claro/escuro
    const themeToggleButton = document.getElementById('themeToggle');
    const themeToggleIcon = themeToggleButton ? themeToggleButton.querySelector('.theme-toggle__icon') : null;
    const THEME_STORAGE_KEY = 'portfolio-theme';

    const updateThemeToggleState = () => {
        if (!themeToggleButton || !themeToggleIcon) return;
        const isLight = body.classList.contains('light-theme');
        const label = isLight ? 'Ativar modo escuro' : 'Ativar modo claro';

        themeToggleIcon.textContent = isLight ? '🌞' : '🌙';
        themeToggleButton.setAttribute('aria-label', label);
        themeToggleButton.setAttribute('title', label);
    };

    const applyStoredTheme = () => {
        const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        body.classList.toggle('light-theme', storedTheme === 'light');
        updateThemeToggleState();
    };

    applyStoredTheme();

    themeToggleButton?.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        const theme = body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem(THEME_STORAGE_KEY, theme);
        updateThemeToggleState();
    });

    // Máscaras e validações do formulário de contato
    const contatoForm = document.getElementById('contatoForm');
    const nomeInput = document.getElementById('contatoNome');
    const telefoneInput = document.getElementById('contatoTelefone');
    const emailInput = document.getElementById('contatoEmail');
    const mensagemInput = document.getElementById('contatoMensagem');
    const mensagemContador = document.getElementById('contatoMensagemContador');
    const feedback = document.getElementById('contatoFeedback');

    const setFeedback = (message = '', type) => {
        if (!feedback) return;
        feedback.textContent = message;
        feedback.classList.remove('success', 'error');
        if (type) feedback.classList.add(type);
    };

    const sanitizeName = value => {
        return value
            .replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s']/g, '')
            .replace(/\s{2,}/g, ' ')
            .replace(/^\s+/, '');
    };

    const formatPhone = value => {
        const digits = value.replace(/\D/g, '').slice(0, 11);
        if (digits.length === 0) {
            return '';
        }
        if (digits.length < 3) {
            return `(${digits}`;
        }
        if (digits.length < 7) {
            return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
        }
        if (digits.length < 11) {
            return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
        }
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    };

    const updateMensagemContador = () => {
        if (!mensagemInput || !mensagemContador) return;
        const maxLength = parseInt(mensagemInput.getAttribute('maxlength') || '500', 10);
        mensagemInput.value = mensagemInput.value.slice(0, maxLength);
        mensagemContador.textContent = mensagemInput.value.length.toString();
    };

    nomeInput?.addEventListener('input', () => {
        nomeInput.value = sanitizeName(nomeInput.value);
    });

    telefoneInput?.addEventListener('input', () => {
        telefoneInput.value = formatPhone(telefoneInput.value);
    });

    emailInput?.addEventListener('input', () => {
        emailInput.value = emailInput.value.replace(/\s/g, '').toLowerCase();
    });

    mensagemInput?.addEventListener('input', () => {
        mensagemInput.value = mensagemInput.value
            .replace(/^\s+/, '')
            .replace(/\s{3,}/g, '  ');
        updateMensagemContador();
    });

    updateMensagemContador();

    contatoForm?.addEventListener('submit', event => {
        event.preventDefault();

        if (!contatoForm.checkValidity()) {
            setFeedback('Por favor, preencha todos os campos obrigatórios corretamente.', 'error');
            contatoForm.reportValidity();
            return;
        }

        setFeedback('Mensagem enviada com sucesso! Em breve entrarei em contato.', 'success');

        contatoForm.reset();
        updateMensagemContador();
    });
});

// Evita animações antes do carregamento completo
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

