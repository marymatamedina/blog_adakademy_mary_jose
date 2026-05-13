const themeToggle = document.getElementById('themeToggle');
const settingsToggle = document.getElementById('settingsThemeToggle');

function setTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
}

function toggleTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'light' : 'dark');
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

if (settingsToggle) {
    settingsToggle.addEventListener('click', toggleTheme);
}
