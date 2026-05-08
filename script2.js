document.addEventListener('DOMContentLoaded', () => {
    const toast = document.getElementById('toast');

    function showToast(text) {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // Эффект появления карточек
    const fadeElements = document.querySelectorAll('.bio-card, .range-item, .threat-card, .help-item');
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

    // Интерактивная подсказка (если кликнуть на карту)
    const mapBlock = document.getElementById('mapPlaceholder');
    if (mapBlock) {
        mapBlock.addEventListener('click', () => {
            showToast('🏔️ Основные места обитания: Нарын, Иссык-Куль, Алай');
        });
    }

    console.log('%c🐆 Снежный барс — эндемик Центральной Азии | Кыргызстан', 'color: #9B8562; font-size: 12px;');
});


// ================== НАСТРОЙКА ИЗОБРАЖЕНИЙ ДЛЯ СТРАНИЦЫ 2 ==================
// 📸 ЗДЕСЬ ВЫ МОЖЕТЕ ВСТАВИТЬ СВОИ ССЫЛКИ НА КАРТИНКИ
const IMAGES_PAGE2 = {
    // Раздел "Охота и питание" (левая часть — текст, правая — фото)
    huntingImage: 'https://24.kg/files/media/358/358835.jpg',
    
    // Раздел "Интересные факты" (правая часть — фото)
    funfactsImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpqwwmGl71z-NZqHTo79_RBQss1bdGUYpuMw&s',
    
    // Можно добавить дополнительные картинки для других блоков
    // rangeMapBackground: 'images/map-kyrgyzstan.jpg',
};

document.addEventListener('DOMContentLoaded', () => {
    
    // ===== ЗАГРУЖАЕМ КАРТИНКУ ДЛЯ РАЗДЕЛА "ОХОТА" =====
    const huntingImageDiv = document.getElementById('huntingImage');
    if (huntingImageDiv && IMAGES_PAGE2.huntingImage) {
        huntingImageDiv.style.backgroundImage = `url('${IMAGES_PAGE2.huntingImage}')`;
        huntingImageDiv.style.backgroundSize = 'cover';
        huntingImageDiv.style.backgroundPosition = 'center';
    }

    // ===== ЗАГРУЖАЕМ КАРТИНКУ ДЛЯ РАЗДЕЛА "ФАКТЫ" =====
    const funfactsImageDiv = document.getElementById('funfactsImage');
    if (funfactsImageDiv && IMAGES_PAGE2.funfactsImage) {
        funfactsImageDiv.style.backgroundImage = `url('${IMAGES_PAGE2.funfactsImage}')`;
        funfactsImageDiv.style.backgroundSize = 'cover';
        funfactsImageDiv.style.backgroundPosition = 'center';
    }

    // Тосты
    const toast = document.getElementById('toast');
    function showToast(text) {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // Эффект появления карточек
    const fadeElements = document.querySelectorAll('.bio-card, .range-item, .threat-card, .help-item');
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

    // Карта-клик
    const mapBlock = document.getElementById('mapPlaceholder');
    if (mapBlock) {
        mapBlock.addEventListener('click', () => {
            showToast('🏔️ Основные места обитания: Нарын, Иссык-Куль, Алай');
        });
    }

    console.log('%c🐆 Снежный барс — эндемик Центральной Азии | Кыргызстан', 'color: #9B8562; font-size: 12px;');
    console.log('%c📸 Изображения загружены из конфига IMAGES_PAGE2', 'color: #6B7A5E; font-size: 10px;');
});