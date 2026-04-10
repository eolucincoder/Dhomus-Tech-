document.getElementById('year').textContent = new Date().getFullYear();
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));

        const portfolioTrack = document.getElementById('portfolio-track');
        const portfolioSlides = Array.from(document.querySelectorAll('#portfolio-track .portfolio-slide'));
        const portfolioCards = Array.from(document.querySelectorAll('#portfolio-track .portfolio-card'));
        const portfolioPrev = document.getElementById('portfolio-prev');
        const portfolioNext = document.getElementById('portfolio-next');
        const portfolioDots = document.getElementById('portfolio-dots');
        let portfolioIndex = 0;

        function setActivePortfolioCard(card) {
            portfolioCards.forEach((item) => item.classList.toggle('is-active', item === card));
        }

        function clearActivePortfolioCards() {
            portfolioCards.forEach((item) => item.classList.remove('is-active'));
        }

        function renderPortfolioDots() {
            portfolioDots.innerHTML = portfolioSlides.map((_, index) => `
                <button
                    type="button"
                    class="h-2.5 w-2.5 rounded-full transition-all ${index === portfolioIndex ? 'bg-white scale-125' : 'bg-white/30'}"
                    aria-label="Ir para o projeto ${index + 1}"
                    data-index="${index}">
                </button>
            `).join('');
        }

        function updatePortfolioSlider() {
            portfolioTrack.style.transform = `translateX(-${portfolioIndex * 100}%)`;
            renderPortfolioDots();
        }

        portfolioPrev.addEventListener('click', () => {
            portfolioIndex = (portfolioIndex - 1 + portfolioSlides.length) % portfolioSlides.length;
            updatePortfolioSlider();
        });

        portfolioNext.addEventListener('click', () => {
            portfolioIndex = (portfolioIndex + 1) % portfolioSlides.length;
            updatePortfolioSlider();
        });

        portfolioDots.addEventListener('click', (event) => {
            const target = event.target.closest('[data-index]');
            if (!target) return;
            portfolioIndex = Number(target.dataset.index);
            updatePortfolioSlider();
        });

        portfolioCards.forEach((card) => {
            card.addEventListener('touchstart', () => {
                setActivePortfolioCard(card);
            }, { passive: true });

            card.addEventListener('touchmove', (event) => {
                const touch = event.touches[0];
                if (!touch) return;
                const touchedCard = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('.portfolio-card');
                if (touchedCard) {
                    setActivePortfolioCard(touchedCard);
                }
            }, { passive: true });

            card.addEventListener('touchend', () => {
                window.setTimeout(clearActivePortfolioCards, 180);
            });

            card.addEventListener('touchcancel', clearActivePortfolioCards);
        });

        updatePortfolioSlider();

        function reveal() {
            var reveals = document.querySelectorAll(".reveal");
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight = window.innerHeight;
                var elementTop = reveals[i].getBoundingClientRect().top;
                if (elementTop < windowHeight - 100) reveals[i].classList.add("active");
            }
        }
        window.addEventListener("scroll", reveal);
        reveal();