// Система переключения тем
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Устанавливаем начальную тему
        this.setTheme(this.currentTheme);

        // Добавляем обработчик события
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Добавляем интерактивность для элементов
        this.addInteractivity();
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.currentTheme = theme;

        // Обновляем текст кнопки
        if (this.themeToggle) {
            this.themeToggle.textContent = theme === 'light' ? 'Темная тема' : 'Светлая тема';
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    addInteractivity() {
        // Добавляем состояния для карточек проектов
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.classList.add('project-card--hovered');
            });
            card.addEventListener('mouseleave', () => {
                card.classList.remove('project-card--hovered');
            });
        });

        // Добавляем состояния для навыков
        const skills = document.querySelectorAll('.skill');
        skills.forEach(skill => {
            skill.addEventListener('click', () => {
                skill.classList.toggle('skill--active');
            });
        });

        // Добавляем фокусные состояния для всех интерактивных элементов
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill, .news-item');
        interactiveElements.forEach(element => {
            element.addEventListener('focus', () => {
                element.classList.add('focused');
            });
            element.addEventListener('blur', () => {
                element.classList.remove('focused');
            });
        });
    }
}

// Инициализируем систему управления темами при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
});

// Добавляем плавные переходы для всех элементов
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        * {
            transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});