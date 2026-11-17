// Подключается в <head> без defer, чтобы тема применилась до отрисовки страницы и не было мигания
const THEME_KEY = 'theme'

function getSavedTheme() {
    try {
        return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
    } catch {
        return 'dark'
    }
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme
}

applyTheme(getSavedTheme())

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle')

    if (!toggle) {
        return
    }

    toggle.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
        applyTheme(nextTheme)

        try {
            localStorage.setItem(THEME_KEY, nextTheme)
        } catch {
            // localStorage недоступен (приватный режим) — тема просто не сохранится
        }
    })
})
