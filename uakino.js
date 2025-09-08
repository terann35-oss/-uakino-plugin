function(){
    // Реєстрація плагіна в Lampa
    Lampa.Plugins.add({
        title: 'UAKino',
        author: 'Твій нік',
        version: '1.0',
        description: 'Плагін для перегляду з сайту UAKino',
        type: 'video'
    });

    // Коли плагін викликають
    Lampa.Listener.follow('app', function(e){
        if(e.type == 'start'){
            console.log('UAKino плагін запущено');
        }
    });

    // Функція пошуку фільмів на UAKino
    function search(query){
        return fetch('https://uakino.one/index.php?do=search&subaction=search&q=' + encodeURIComponent(query))
            .then(r => r.text())
            .then(html => {
                let results = [];

                // Шукаємо блоки з фільмами
                let matches = html.matchAll(/<div class="short-item".*?<a href="(.*?)".*?<img src="(.*?)".*?alt="(.*?)"/gs);
                for (let m of matches) {
                    results.push({
                        url: m[1],
                        poster: m[2],
                        title: m[3]
                    });
                }

                return results;
            });
    }

    // Експорт для Lampa
    Lampa.UAKino = {
        search
    };
})();
