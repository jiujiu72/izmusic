/* ============================================
   izmusic 主题管理模块
   支持：暗黑主题(dark)、白色主题(light)、纯黑主题(black)
   ============================================ */

const ThemeManager = {
    CURRENT_THEME_KEY: 'izmusic_current_theme',
    DEFAULT_THEME: 'dark',
    
    themes: {
        dark: {
            name: '暗黑模式',
            icon: 'fa-moon',
            class: 'theme-dark'
        },
        light: {
            name: '浅色模式',
            icon: 'fa-sun',
            class: 'theme-light'
        },
        black: {
            name: '纯黑模式',
            icon: 'fa-adjust',
            class: 'theme-black'
        }
    },
    
    init() {
        const savedTheme = localStorage.getItem(this.CURRENT_THEME_KEY) || this.DEFAULT_THEME;
        this.setTheme(savedTheme);
        this.bindEvents();
    },
    
    setTheme(themeName) {
        if (!this.themes[themeName]) {
            console.warn(`Unknown theme: ${themeName}`);
            return;
        }
        
        const html = document.documentElement;
        
        Object.values(this.themes).forEach(theme => {
            html.classList.remove(theme.class);
        });
        
        html.classList.add(this.themes[themeName].class);
        
        localStorage.setItem(this.CURRENT_THEME_KEY, themeName);
        
        this.updateThemeButton(themeName);
        
        const event = new CustomEvent('themeChange', { detail: { theme: themeName } });
        document.dispatchEvent(event);
    },
    
    getCurrentTheme() {
        return localStorage.getItem(this.CURRENT_THEME_KEY) || this.DEFAULT_THEME;
    },
    
    updateThemeButton(themeName) {
        const themeBtn = document.getElementById('themeBtn');
        if (themeBtn) {
            const icon = themeBtn.querySelector('i');
            if (icon) {
                icon.className = `fas ${this.themes[themeName].icon}`;
            }
        }
        
        document.querySelectorAll('.theme-option').forEach(option => {
            const optionTheme = option.dataset.theme;
            option.classList.toggle('active', optionTheme === themeName);
        });
    },
    
    toggleThemeDropdown() {
        const dropdown = document.getElementById('themeDropdown');
        if (dropdown) {
            dropdown.classList.toggle('hidden');
        }
    },
    
    closeThemeDropdown() {
        const dropdown = document.getElementById('themeDropdown');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
    },
    
    bindEvents() {
        document.addEventListener('click', (e) => {
            const themeBtn = document.getElementById('themeBtn');
            const dropdown = document.getElementById('themeDropdown');
            
            if (themeBtn && themeBtn.contains(e.target)) {
                this.toggleThemeDropdown();
            } else if (dropdown && !dropdown.contains(e.target)) {
                this.closeThemeDropdown();
            }
        });
        
        document.querySelectorAll('.theme-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const themeName = option.dataset.theme;
                if (themeName) {
                    this.setTheme(themeName);
                    this.closeThemeDropdown();
                }
            });
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeThemeDropdown();
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
});
