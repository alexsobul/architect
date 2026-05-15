// Активная навигация
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.style.color = '#f0c45a';
            link.style.fontWeight = 'bold';
        }
    });
    
    // Плавная прокрутка для якорей
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Добавляем анимацию для карточек
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
    
    // // Предзагрузка изображений для галереи
    // const galleryImages = document.querySelectorAll('.gallery img');
    // galleryImages.forEach(img => {
    //     img.addEventListener('load', () => {
    //         img.style.opacity = '1';
    //     });
    //     img.style.opacity = '0';
    //     img.style.transition = 'opacity 0.5s ease';
    // });
});

// Обработка ошибок загрузки изображений
window.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'https://via.placeholder.com/800x600?text=Архитектурное+изображение';
    }
}, true);


let sr = ScrollReveal({
    distance: '165px',
    duration: 1600,
    reset:false
})
let sr2 = ScrollReveal({
    distance: '165px',
    duration: 3000,
    reset:false
})
sr.reveal('.ccb1',{delay:500, origin:'left'});
sr.reveal('.ccb2',{delay:500, origin:'right'});
sr2.reveal('.cf1',{delay:500, origin:'bottom'});
sr2.reveal('.cf2',{delay:500, origin:'top'});
sr2.reveal('.cc1',{delay:500, origin:'left'});
sr2.reveal('.cc2',{delay:500, origin:'bottom'});
sr2.reveal('.cc3',{delay:500, origin:'rignt'});
sr.reveal('.abilities-card',{delay:100, origin:'top'});
sr.reveal('.special-img',{delay:100, origin:'left'});

