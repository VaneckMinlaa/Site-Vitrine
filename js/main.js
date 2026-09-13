
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger-menu');
    const nav = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('burger-active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('nav-active');
                burger.classList.remove('burger-active');
            });
        });
    }

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
    window.openDetail = (roomId) => {
        const overlay = document.getElementById('room-detail');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
        
        if (roomId === 'chambre-duo') {
            document.getElementById('detail-title').innerText = 'Chambre Partagée Zen';
            document.getElementById('detail-price').innerHTML = '320000FCFA<span>/mois</span>';
            document.getElementById('detail-main-img').src = 'assets/images/room2.jpg';
        } else if (roomId === 'suite') {
            document.getElementById('detail-title').innerText = 'Suite Universitaire';
            document.getElementById('detail-price').innerHTML = '60000FCFA<span>/mois</span>';
            document.getElementById('detail-main-img').src = 'assets/images/room3.jpg';
        } else {
            document.getElementById('detail-title').innerText = 'Studio Solo Confort';
            document.getElementById('detail-price').innerHTML = '45000FCFA<span>/mois</span>';
            document.getElementById('detail-main-img').src = 'assets/images/room1.jpg';
        }
    };

    window.closeDetail = () => {
        const overlay = document.getElementById('room-detail');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    console.log('Premium Features Initialized.');
});
