// Foto de perfil: trata também imagens que já estavam no cache.
    const profilePhoto = document.getElementById('profile-photo');
    const photoFallback = document.getElementById('photo-fallback');

    function showProfilePhoto() {
      if (profilePhoto.naturalWidth > 0) {
        photoFallback.classList.add('is-hidden');
        profilePhoto.style.display = 'block';
      } else {
        profilePhoto.style.display = 'none';
        photoFallback.classList.remove('is-hidden');
      }
    }

    profilePhoto.addEventListener('load', showProfilePhoto);
    profilePhoto.addEventListener('error', showProfilePhoto);

    if (profilePhoto.complete) {
      showProfilePhoto();
    }

    // Luz azul discreta que acompanha o mouse (não interfere nos cliques).
    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (supportsFinePointer) {
      window.addEventListener('pointermove', (event) => {
        document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
        document.body.classList.add('cursor-glow-active');
      });

      document.documentElement.addEventListener('pointerleave', () => {
        document.body.classList.remove('cursor-glow-active');
      });
    }

    // Sempre que aprender algo novo, adicione aqui
    const SKILLS = [
      'Linux',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Python',
      'PHP',
      'MySQL',
      'Git',
      'GitHub',
      'WordPress'
    ];

    const skillsContainer = document.getElementById('skills-container');
    SKILLS.forEach((tech) => {
      const span = document.createElement('span');
      span.className = tech === 'Linux' ? 'skill-tag highlight' : 'skill-tag';
      span.textContent = tech;
      skillsContainer.appendChild(span);
    });

    // Ano automático no rodapé
    document.getElementById('year').textContent = new Date().getFullYear();

    // Botão copiar link do GitHub
    const copyBtn = document.getElementById('copy-gh');
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('https://github.com/byreiis');
        copyBtn.textContent = 'Copiado!';
        setTimeout(() => {
          copyBtn.textContent = 'Copiar';
        }, 2000);
      } catch {
        copyBtn.textContent = 'Copiar';
      }
    });
// =================================
// ANIMAÇÕES BYREIIS
// =================================

const elementos = document.querySelectorAll(
    'header, .hero-card, .photo-card, .about-card, .wa-card, .gh-card, .socials-card, footer'
);

const movimentoReduzido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (!movimentoReduzido && 'IntersectionObserver' in window) {

    const observador = new IntersectionObserver((entradas, observer) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add('is-visible');

                observer.unobserve(entrada.target);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
    });

    elementos.forEach((elemento, indice) => {

        elemento.classList.add('reveal-on-scroll');

        elemento.style.setProperty(
            '--reveal-delay',
            `${(indice % 4) * 85}ms`
        );

        observador.observe(elemento);

    });

} else {

    elementos.forEach((elemento) => {
        elemento.classList.add('is-visible');
    });

}