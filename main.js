document.addEventListener('DOMContentLoaded', () => {
    // User Dropdown Logic
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const authBtns = document.getElementById('auth-btns');
    const userMenu = document.getElementById('userMenu');

    // For demo purposes: Simulate login if user click register
    const registerBtn = document.querySelector('.btn-register');
    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (authBtns && userMenu) {
                authBtns.style.display = 'none';
                userMenu.style.display = 'flex';
            }
        });
    }

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            userDropdown.classList.remove('show');
        });

        userDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // Category selection simulation
    const categoryChips = document.querySelectorAll('.category-chip');
    categoryChips.forEach(chip => {
        chip.addEventListener('click', () => {
            categoryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    // Mock logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (authBtns && userMenu) {
                authBtns.style.display = 'flex';
                userMenu.style.display = 'none';
            }
        });
    }
});
