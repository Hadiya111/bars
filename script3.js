const IMAGES_PAGE3 = {
    heroBg: "https://kloop.kg/wp-content/uploads/2020/12/gory-kr-Amir-Asakeev-3.jpg",
    parallaxBg: "https://kloop.kg/wp-content/uploads/2020/12/gory-kr-Kymbat-Egemberdieva.jpg",
    midBg: "https://asiaoutdoor.club/wp-content/uploads/2024/10/Khan_Tengri_Pyramid-optimized.jpg",
    ctaBg: "https://img.geliophoto.com/winterkg/70_winterkg.jpg",
    techImage: "https://i.pinimg.com/236x/ba/74/d4/ba74d4e5d31699c2756cc957f2807c0c.jpg",
    gallery: [
        { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFvdEwjX1UoRsZh8-pFLf75wq7POkj0As53g&s", title: 'Ирбис на скале', description: 'Сарычат-Эрташ, 2024' },
        { url: "https://kloop.kg/wp-content/uploads/2022/07/akilbirs-foto-18.jpg", title: 'Ночной патруль', description: 'Фотоловушка, Нарын, 2023' },
        { url: "https://animals.pibig.info/uploads/posts/2023-04/1681764038_animals-pibig-info-p-snezhnii-bars-detenish-zhivotnie-vkontakte-2.jpg", title: 'Мать с детёнышем', description: 'Кум-Тор, весна 2024' },
        { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3AtvR8JEypO7VE4uuHNX_1Q3jO5V-xGZhNw&s", title: 'Следы на снегу', description: 'Алай, февраль 2025' },
        { url: "https://preview.redd.it/the-gorgeous-eyes-of-this-snow-leopard-v0-gpmd2owfzkm51.jpg?width=640&crop=smart&auto=webp&s=6c93a99be03addd7dcf67e062a3769abe8bd18b3", title: 'Охотничий взгляд', description: 'Терскей Ала-Тоо' },
        { url: "https://img.freepik.com/free-photo/sunrise-mountains_23-2152014214.jpg?semt=ais_hybrid&w=740&q=80", title: 'Закат в горах', description: 'Заповедник, 2024' }
    ]
};

const STORIES = [
    { author: 'Айбек М., егерь', role: 'Сарычат-Эрташ', text: 'Три ночи подряд фотоловушка фиксировала одного и того же барса. Он обходил свои владения, проверял метки.', date: 'октябрь 2024' },
    { author: 'Елена В., биолог', role: 'Нарынская область', text: 'Мы установили 12 новых фотоловушек в труднодоступных ущельях. Через две недели — первый снимок барса.', date: 'март 2025' },
    { author: 'Тимур К., волонтёр', role: 'Иссык-Куль', text: 'Барс мяукал, как домашняя кошка, но гораздо громче. Он прошёл в 50 метрах от палатки.', date: 'август 2024' },
    { author: 'Пресс-служба Минприроды', role: 'официально', text: 'В 2024 году подтверждено обитание барса в западной части Алайского хребта. Расширение ареала на 1200 км².', date: 'декабрь 2024' }
];

const SIGHTINGS = [
    { location: '🏔️ Ущелье Джеты-Огуз', date: 'февраль 2025', type: 'фотоловушка' },
    { location: '🏔️ Перевал Тёплый ключ', date: 'январь 2025', type: 'следы' },
    { location: '🏔️ Заповедник Кум-Тор', date: 'декабрь 2024', type: 'прямая встреча' },
    { location: '🏔️ Нарынский хребет', date: 'ноябрь 2024', type: 'фотоловушка' },
    { location: '🏔️ Ат-Баши', date: 'октябрь 2024', type: 'две особи' },
    { location: '🏔️ Сарычат-Эрташ', date: 'сентябрь 2024', type: 'самка с детёнышем' }
];

document.addEventListener('DOMContentLoaded', () => {
    // Фоновые картинки
    const heroBg = document.getElementById('heroBgSection');
    if (heroBg && IMAGES_PAGE3.heroBg !== "ДОБАВЬ_ССЫЛКУ") heroBg.style.backgroundImage = `url('${IMAGES_PAGE3.heroBg}')`;
    
    const parallax = document.getElementById('parallaxSection');
    if (parallax && IMAGES_PAGE3.parallaxBg !== "ДОБАВЬ_ССЫЛКУ") parallax.style.backgroundImage = `url('${IMAGES_PAGE3.parallaxBg}')`;
    
    const midBg = document.getElementById('midBgSection');
    if (midBg && IMAGES_PAGE3.midBg !== "ДОБАВЬ_ССЫЛКУ") midBg.style.backgroundImage = `url('${IMAGES_PAGE3.midBg}')`;
    
    const ctaBg = document.getElementById('ctaBgSection');
    if (ctaBg && IMAGES_PAGE3.ctaBg !== "ДОБАВЬ_ССЫЛКУ") ctaBg.style.backgroundImage = `url('${IMAGES_PAGE3.ctaBg}')`;
    
    const techImage = document.getElementById('techImage');
    if (techImage && IMAGES_PAGE3.techImage !== "ДОБАВЬ_ССЫЛКУ") techImage.style.backgroundImage = `url('${IMAGES_PAGE3.techImage}')`;

    // Галерея
    const galleryContainer = document.getElementById('expandedGallery');
    if (galleryContainer) {
        IMAGES_PAGE3.gallery.forEach(item => {
            const card = document.createElement('div');
            card.className = 'gallery-card';
            const imgStyle = item.url !== "ДОБАВЬ_ССЫЛКУ" ? `background-image: url('${item.url}')` : 'background-color: #9B8562';
            card.innerHTML = `<div class="gallery-card-img" style="${imgStyle}"></div><div class="gallery-card-info"><h3>${item.title}</h3><p>${item.description}</p></div>`;
            galleryContainer.appendChild(card);
        });
    }

    // Истории
    const storiesContainer = document.getElementById('storiesGrid');
    if (storiesContainer) {
        STORIES.forEach(story => {
            const card = document.createElement('div');
            card.className = 'story-card';
            card.innerHTML = `<div class="story-author"><div class="author-icon">👤</div><div><div class="author-name">${story.author}</div><div class="author-role">${story.role}</div></div></div><p class="story-text">«${story.text}»</p><div class="story-date">${story.date}</div>`;
            storiesContainer.appendChild(card);
        });
    }

    // Наблюдения
    const sightingsContainer = document.getElementById('sightingsGrid');
    if (sightingsContainer) {
        SIGHTINGS.forEach(s => {
            const card = document.createElement('div');
            card.className = 'sighting-card';
            card.innerHTML = `<div class="sighting-location">${s.location}</div><h3>${s.type}</h3><div class="sighting-date">${s.date}</div>`;
            sightingsContainer.appendChild(card);
        });
    }

    // Тосты
    const toast = document.getElementById('toast');
    function showToast(text) {
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    const ctaBtn = document.getElementById('ctaHelpBtn');
    if (ctaBtn) ctaBtn.addEventListener('click', () => showToast('💚 Спасибо за поддержку барсов Тянь-Шаня!'));

    // Анимации
    const fadeElements = document.querySelectorAll('.gallery-card, .story-card, .sighting-card');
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