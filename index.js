// index.js
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('birthdayMusic');
    const musicBtn = document.getElementById('musicControl');
    let musicStarted = false;
    let musicPausedByScroll = false;
    let lastScrollY = window.scrollY;

    // Функция запуска музыки
    function playMusic() {
        if (!musicStarted) {
            audio.play()
                .then(() => {
                    musicStarted = true;
                    musicBtn.textContent = 'Pause ⏸';
                    musicBtn.classList.remove('hidden'); // показываем кнопку
                    console.log('Музыка играет');
                })
                .catch(e => console.log('Ошибка:', e));
        } else if (audio.paused && !musicPausedByScroll) {
            audio.play();
            musicBtn.textContent = 'Pause ⏸';
            musicBtn.classList.remove('hidden');
        }
    }

    // Функция остановки музыки
    function pauseMusic() {
        if (!audio.paused) {
            audio.pause();
            musicBtn.textContent = 'Play ▶';
        }
    }

    // Кнопка управления
    musicBtn.addEventListener('click', function() {
        if (audio.paused) {
            playMusic();
            musicPausedByScroll = false;
        } else {
            pauseMusic();
        }
    });

    // Отслеживаем прокрутку
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Скролл ВНИЗ - кнопка исчезает, музыка останавливается
        if (currentScrollY > 100 && currentScrollY > lastScrollY) {
            // Прячем кнопку
            musicBtn.classList.add('hidden');
            
            // Останавливаем музыку, если играет
            if (musicStarted && !audio.paused) {
                audio.pause();
                audio.currentTime = 0;
                musicBtn.textContent = 'Play ▶';
                musicPausedByScroll = true;
                console.log('Музыка остановлена - скролл вниз');
            }
        }
        
        // Скролл ВВЕРХ и вернулись наверх - кнопка появляется, музыка возобновляется
        if (currentScrollY < 50 && currentScrollY < lastScrollY) {
            // Показываем кнопку
            musicBtn.classList.remove('hidden');
            
            // Возобновляем музыку, если была остановлена скроллом
            if (musicPausedByScroll) {
                audio.play()
                    .then(() => {
                        musicBtn.textContent = 'Pause ⏸';
                        musicPausedByScroll = false;
                        console.log('Музыка возобновлена - вернулись наверх');
                    })
                    .catch(e => console.log('Ошибка возобновления:', e));
            }
        }
        
        // Если просто скроллим вверх, но не до самого верха
        if (currentScrollY < 100 && currentScrollY > 50) {
            musicBtn.classList.remove('hidden');
        }
        
        lastScrollY = currentScrollY;
    });

    // Запускаем при первом клике где угодно
    document.addEventListener('click', function startOnClick() {
        if (!musicStarted) {
            playMusic();
        }
        document.removeEventListener('click', startOnClick);
    }, { once: true });

    // Также запускаем при первом скролле
    document.addEventListener('scroll', function startOnScroll() {
        if (!musicStarted && window.scrollY < 50) {
            playMusic();
        }
    }, { once: true });
});

// Код для галереи
document.addEventListener('DOMContentLoaded', function() {
    const galleryTrack = document.querySelector('.gallery-track');
    const galleryRange = document.getElementById('galleryRange');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const totalItems = galleryItems.length;
    
    if (galleryTrack && galleryRange) {
        let currentIndex = 0;
        
        function updateGalleryPosition(index) {
            galleryTrack.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)';
            galleryTrack.style.transform = `translateX(-${index * 100}%)`;
        }
        
        galleryRange.addEventListener('input', function(e) {
            currentIndex = parseInt(e.target.value);
            updateGalleryPosition(currentIndex);
        });
        
        // Колесико мыши
        galleryTrack.addEventListener('wheel', function(e) {
            e.preventDefault();
            const delta = e.deltaY > 0 ? 1 : -1;
            let newIndex = currentIndex + delta;
            
            if (newIndex < 0) newIndex = 0;
            if (newIndex >= totalItems) newIndex = totalItems - 1;
            
            if (newIndex !== currentIndex) {
                currentIndex = newIndex;
                galleryRange.value = currentIndex;
                updateGalleryPosition(currentIndex);
            }
        });
        
        // Инициализация
        updateGalleryPosition(0);
    }
});
// Эффект имени по центру ВТОРОЙ СТРАНИЦЫ
document.addEventListener('DOMContentLoaded', function() {
    const page2 = document.querySelector('.page2');
    if (!page2) return;
    
    // Проверяем, есть ли уже элемент, если нет - создаем
    let nameHover = page2.querySelector('.inventory-name-hover');
    if (!nameHover) {
        nameHover = document.createElement('div');
        nameHover.className = 'inventory-name-hover';
        page2.appendChild(nameHover);
    }
    
    const cells = document.querySelectorAll('.inventory-cell:not(.empty)');
    
    cells.forEach(cell => {
        // Берем имя из data-name, если нет - из alt картинки
        const img = cell.querySelector('img');
        const name = cell.dataset.name || (img ? img.alt : 'Маска');
        
        cell.addEventListener('mouseenter', function() {
            nameHover.textContent = name;
            nameHover.classList.add('active');
        });
        
        cell.addEventListener('mouseleave', function() {
            nameHover.classList.remove('active');
        });
    });
});
// Данные для голосовых сообщений
const voiceMessages = {
    'Самурай': [
        { name: 'История', file: 'kaef.mp3', time: '1:23' },
    ],
    'Они': [
        { name: 'Рык', file: 'oni_roar.mp3', time: '0:08' },
    ],
    'Хання': [
        { name: 'Шепот', file: 'hannya_whisper.mp3', time: '0:32' },
    ],
    // Добавь для всех масок...
};

document.addEventListener('DOMContentLoaded', function() {
    const player = document.getElementById('voicePlayer');
    const playerImage = document.getElementById('playerImage');
    const playerName = document.getElementById('playerName');
    const playlist = document.getElementById('playlist');
    const closeBtn = document.getElementById('closePlayer');
    
    // Создаем аудио элемент
    const audio = new Audio();
    audio.className = 'voice-audio';
    document.body.appendChild(audio);
    
    let currentPlayingItem = null;
    
    // Клик на ячейку инвентаря
    const cells = document.querySelectorAll('.inventory-cell:not(.empty)');
    cells.forEach(cell => {
        cell.addEventListener('click', function(e) {
            const img = this.querySelector('img');
            const name = this.dataset.name || (img ? img.alt : 'Маска');
            const imgSrc = img ? img.src : '';
            
            // Открываем плеер
            openPlayer(name, imgSrc);
        });
    });
    
    // Функция открытия плеера
    function openPlayer(maskName, imageSrc) {
        playerImage.src = imageSrc;
        playerName.textContent = maskName;
        
        // Заполняем плейлист
        playlist.innerHTML = '';
        const messages = voiceMessages[maskName] || [
            { name: 'Голосовое сообщение', file: 'default.mp3', time: '0:30' }
        ];
        
        messages.forEach((msg, index) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            item.dataset.index = index;
            item.dataset.file = msg.file;
            
            item.innerHTML = `
                <img src="${imageSrc}" class="playlist-item-image">
                <div class="playlist-item-info">
                    <div class="playlist-item-name">${msg.name}</div>
                    <div class="playlist-item-time">${msg.time}</div>
                </div>
                <button class="playlist-item-play">▶</button>
            `;
            
            // Кнопка воспроизведения
            const playBtn = item.querySelector('.playlist-item-play');
            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                if (currentPlayingItem === item) {
                    // Пауза/плей текущего
                    if (audio.paused) {
                        audio.play();
                        playBtn.textContent = '⏸';
                        playBtn.classList.add('playing');
                    } else {
                        audio.pause();
                        playBtn.textContent = '▶';
                        playBtn.classList.remove('playing');
                    }
                } else {
                    // Новый трек
                    if (currentPlayingItem) {
                        const oldBtn = currentPlayingItem.querySelector('.playlist-item-play');
                        oldBtn.textContent = '▶';
                        oldBtn.classList.remove('playing');
                        currentPlayingItem.classList.remove('active');
                    }
                    
                    audio.src = msg.file;
                    audio.play();
                    playBtn.textContent = '⏸';
                    playBtn.classList.add('playing');
                    item.classList.add('active');
                    currentPlayingItem = item;
                }
            });
            
            // Клик на элемент плейлиста
            item.addEventListener('click', () => {
                playBtn.click();
            });
            
            playlist.appendChild(item);
        });
        
        // Показываем плеер
        player.classList.add('active');
    }
    
    // Закрытие плеера
    closeBtn.addEventListener('click', function() {
        audio.pause();
        audio.currentTime = 0;
        player.classList.remove('active');
        currentPlayingItem = null;
    });
    
    // Закрытие по клику вне плеера
    player.addEventListener('click', function(e) {
        if (e.target === player) {
            closeBtn.click();
        }
    });
    
    // Когда аудио заканчивается
    audio.addEventListener('ended', function() {
        if (currentPlayingItem) {
            const playBtn = currentPlayingItem.querySelector('.playlist-item-play');
            playBtn.textContent = '▶';
            playBtn.classList.remove('playing');
            currentPlayingItem.classList.remove('active');
            currentPlayingItem = null;
        }
    });
});