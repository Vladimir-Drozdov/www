// change_logo.js
(function() {
    const newFavicon = '/local/favicons/emelya-logo.png';
    const newTitle = 'Emelya MICASA';

    function setCustomFavicon() {
        // Заменяем все иконки
        document.querySelectorAll('link[rel*="icon"], link[rel="apple-touch-icon"]').forEach(link => {
            link.href = newFavicon;
        });

        // Принудительно добавляем/обновляем
        let iconLink = document.querySelector('link[rel="icon"]');
        if (!iconLink) {
            iconLink = document.createElement('link');
            iconLink.rel = 'icon';
            iconLink.type = 'image/png';
            document.head.appendChild(iconLink);
        }
        iconLink.href = newFavicon;

        // Title
        document.title = newTitle;
    }

    // Запускаем сразу + наблюдатель
    setCustomFavicon();
    setTimeout(setCustomFavicon, 800);
    setTimeout(setCustomFavicon, 2000);

    const observer = new MutationObserver(setCustomFavicon);
    observer.observe(document.head, { childList: true, subtree: true });
})();