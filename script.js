const IMAGES = {
    heroBackground: "ДОБАВЬ_ССЫЛКУ",
    gallery: [
        "https://sputnik.kz/img/774/20/7742033_0:200:1921:1280_1920x0_80_0_0_44d614734bf967eb3f55486aef51b871.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7yyJKqoNF0YQMgRIQ0XpO2T2YDrAJrnRQwQ&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCTMTrfAbMRabJ0Uhh1IWrrWO1j7I8_H_LJA&s",
        "https://sayanzapoved.ru/wp-content/uploads/2022/08/%D1%81%D0%BD.jpg"
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const heroBg = document.querySelector('.hero__bg');
    if (heroBg && IMAGES.heroBackground !== "ДОБАВЬ_ССЫЛКУ") {
        heroBg.style.backgroundImage = `url('${IMAGES.heroBackground}')`;
    }

    const introBlock = document.getElementById('mountainIntro');
    if (introBlock) {
        setTimeout(() => {
            introBlock.classList.add('hide');
            setTimeout(() => {
                if (introBlock.parentNode) introBlock.style.display = 'none';
            }, 1000);
        }, 2200);
    }

    const galleryContainer = document.getElementById('galleryGrid');
    if (galleryContainer) {
        IMAGES.gallery.forEach((url, i) => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            if (url !== "ДОБАВЬ_ССЫЛКУ") div.style.backgroundImage = `url('${url}')`;
            else div.style.backgroundColor = '#9B8562';
            galleryContainer.appendChild(div);
        });
    }

    const donateBtn = document.getElementById('donateBtn');
    const toast = document.getElementById('toast');
    function showToast(text) {
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }
    if (donateBtn) donateBtn.addEventListener('click', () => showToast('🏔️ Спасибо за поддержку барсов Тянь-Шаня!'));

    const fadeElements = document.querySelectorAll('.card, .conservation__item, .gallery-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});