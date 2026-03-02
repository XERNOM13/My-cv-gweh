document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleksi Elemen yang dibutuhkan
    const themeToggleBtn = document.getElementById('theme-toggle');
    const navbarToggleBtn = document.getElementById('navbar-toggle');
    const navbar = document.getElementById('navbar');
    const icon = themeToggleBtn.querySelector('i');
    const navbarIcon = navbarToggleBtn.querySelector('i');
    
    // 2. Cek preferensi tema di Local Storage (agar tetap diingat saat refresh)
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        if (currentTheme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun'); // Ganti ikon jadi matahari
        }
    }

    // 3. Logika Ganti Tema saat tombol diklik
    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            // Ganti ke Light Mode
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            
            // Ganti ikon
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            // Ganti ke Dark Mode
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            
            // Ganti ikon
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });

    // 4. Logika Toggle Navbar
    navbarToggleBtn.addEventListener('click', () => {
        navbar.classList.toggle('hidden');
        
        // Ganti ikon burger ke X saat terbuka
        if (navbar.classList.contains('hidden')) {
            navbarIcon.classList.remove('fa-times');
            navbarIcon.classList.add('fa-bars');
        } else {
            navbarIcon.classList.remove('fa-bars');
            navbarIcon.classList.add('fa-times');
        }
    });

    // 5. Smooth scrolling handled by CSS; JS fallback for browsers that need it
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Optional: you can add scroll-spy or easing adjustments here if needed

});