// 1. Находим нашу кнопку по её ID
const themeButton = document.getElementById('themeBtn');
// 2. Вешаем слушатель события клик
themeButton.addEventListener('click', function() {
    // 3. Переключаем класс dark-theme на самом верхнем уровне — у тега body
    document.body.classList.toggle('dark-theme');
    // 4. Логическое задание: Меняем текст на кнопке в зависимости от темы
    if (document.body.classList.contains('dark-theme')) {
        themeButton.textContent = '☀ Светлая тема';
    } else {
        themeButton.textContent = '🌙 Темная тема';
    }
});


// Имитация базы данных статей
const initialArticles = [
    {
        id: 1,
        title: "Театр: магия живого действия",
        date: "15 сентября 2026",
        isoDate: "2026-09-15",
        text: "Театр — одно из древнейших искусств, в котором история оживает прямо на глазах у зрителя. Само слово «театр» пришло из греческого языка и означает «место для зрелищ». И правда: здесь всё строится на встрече сцены и зала — без зрителя театра не бывает. В основе любого спектакля — игра актёров, но театр никогда не бывает только про актёрское мастерство. Это всегда синтез: литература даёт сюжет, художник создаёт декорации, композитор пишет музыку, а режиссёр собирает всё в единую картину. Именно эта многослойность делает каждый спектакль уникальным — даже одну и ту же пьесу в разных постановках можно увидеть совершенно по‑разному. Существует множество видов театра: драматический, оперный, балетный, кукольный, уличный и многие другие. У каждого — свои выразительные средства: где‑то главным становится слово, где‑то — музыка или пластика тела. Но в любом случае театр говорит о важном: о человеческих чувствах, конфликтах, мечтах и страхах. Сегодня театр не только бережно хранит классику, но и смело экспериментирует: пробует новые формы, выходит за пределы сцены, вовлекает зрителей в действие. И всё равно остаётся тем самым местом, где в течение нескольких часов можно прожить чужую жизнь, почувствовать чужую боль и радость — и чуть лучше понять себя. Интересный факт. Символ театра — две маски: улыбающаяся (комедия) и скорбящая (трагедия), напоминающие о двух древнейших жанрах.",
        tags: "#театр #искусство #культура"
    },
    {
        id: 2,
        title: "Зачем театру декорации",
        date: "10 сентября 2026",
        isoDate: "2026-09-10",
        text: "Самое главное в оформлении спектакля-декорации, от латинского «декоро»-«украшаю». Декорация изображает место и время действия. Это может быть комната, дворец, городская площадь, сад или дремучий лес. Декорации — это не просто фон. Они создают пространство, в котором живёт актёр, задают атмосферу и помогают зрителю поверить в происходящее. Хорошая сценография работает как молчаливый партнёр спектакля.",
        tags: "#театр #сценография #декорации"
    },
    {
        id: 3,
        title: "Как менялись декорации: краткая история",
        date: "5 сентября 2026",
        isoDate: "2026-09-05",
        text: "От античных ширм и средневековых беседок до сложных машин барокко и современных проекций. История декораций — это путь от условного обозначения места к полному погружению зрителя в мир спектакля. Античность и Средневековье: оформление условное — архитектурный фон (скена) или символические «домики», обозначающие место действия. Возрождение (XVI в.): рождение перспективных декораций — рисованные холсты создают иллюзию глубины сцены. Барокко и классицизм (XVII–XVIII вв.): сменяемые декорации с помощью техники — вращающиеся призмы (теларии) и кулисная система; сцена становится «коробкой». XIX век: историзм и романтизм — стремление к точности эпохи, объёмные конструкции, эффекты газового освещения. XX–XXI века: отказ от иллюзорности в пользу условности и единых установок; свет и объём важнее живописи; сегодня — цифровые проекции и иммерсивные среды.",
        tags: "#история #театр #сценография"
    },
    {
        id: 4,
        title: "Из чего и как создают декорации",
        date: "5 сентября 2026",
        isoDate: "2026-09-05",
        text: "Дерево, фанера, металл, ткань и пенопласт — основа любой декорации. Сначала художник рисует эскиз, в нём нужно отразить настроение спектакля, затем макет, и только потом мастера собирают конструкцию, расписывают её и проверяют на сцене.",
        tags: "#материалы #изготовление #декорации"
    }
];
const postsContainer = 
document.getElementById('postsContainer');
function renderArticles(articlesArray) {
    // Очищаем контейнер перед каждым рендером, чтобы статьи не дублировались
    postsContainer.innerHTML = '';
    // Если ничего не найдено, выводим сообщение
    if (articlesArray.length === 0) {
        postsContainer.innerHTML = '<p class="no-results">Ничего не найдено</p>';
        return;
    }
    //Проходим циклом по каждому объекту в массиве
    articlesArray.forEach(article => {
       // Обрезаем текст до 120 символов для анонса
        const shortText = article.text.length > 120
            ? article.text.slice(0, 120).trim() + '…'
            : article.text;

        const articleHtml = `
            <article>
                <header>
                    <h3>${article.title}</h3>
                    <p>Опубликовано: <time datetime="${article.isoDate}">${article.date}</time></p>
                </header>
                <p class="article-text" data-short="${shortText}" data-full="${article.text}">${shortText}</p>
                <button class="read-more-btn" type="button">Читать далее</button>
                <footer>
                    <p>Теги: ${article.tags}</p>
                     <button class="like-btn" type="button" data-id="${article.id}">
                ❤ <span class="like-count">0</span>
            </button>
                </footer>
            </article>
        `;
        postsContainer.insertAdjacentHTML('beforeend', articleHtml);
    });
}

// ===== Раскрытие полного текста по клику (делегирование) =====
postsContainer.addEventListener('click', function (clickEvent) {
    // --- Читать далее / Свернуть ---
    if (clickEvent.target.classList.contains('read-more-btn')) {
        const btn = clickEvent.target;
        const textEl = btn.previousElementSibling;
        const isExpanded = btn.dataset.expanded === 'true';

        if (isExpanded) {
            textEl.textContent = textEl.dataset.short;
            btn.textContent = 'Читать далее';
            btn.dataset.expanded = 'false';
        } else {
            textEl.textContent = textEl.dataset.full;
            btn.textContent = 'Свернуть';
            btn.dataset.expanded = 'true';
        }
        return;   // ← выходим из обработчика, но уже после if/else
    }

    // --- Лайк ---
    if (clickEvent.target.closest('.like-btn')) {
        const btn = clickEvent.target.closest('.like-btn');
        const countSpan = btn.querySelector('.like-count');
        const articleId = btn.dataset.id;

        let currentLikes = parseInt(countSpan.textContent, 10) || 0;
        const isLiked = btn.dataset.liked === 'true';

        if (isLiked) {
            currentLikes = Math.max(0, currentLikes - 1);
            btn.dataset.liked = 'false';
            btn.classList.remove('liked');
            
        } else {
            currentLikes++;
            btn.dataset.liked = 'true';
            btn.classList.add('liked');
           
        }

        countSpan.textContent = currentLikes;
        
    }
});
// ===== Живой поиск по заголовку, тексту и тегам =====
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', function (event) {
    const searchText = event.target.value.toLowerCase().trim();

    const filteredArticles = initialArticles.filter(article => {
        const inTitle = article.title.toLowerCase().includes(searchText);
        const inText = article.text.toLowerCase().includes(searchText);
        const inTags = article.tags.toLowerCase().includes(searchText);
        return inTitle || inText || inTags;
    });

    renderArticles(filteredArticles);
});

// ===== Первичный рендер =====
renderArticles(initialArticles);
// 1. Находим форму и её элементы
const addForm = 
document.getElementById('addArticleForm');
const postTitleInput = 
document.getElementById('postTitle');
const postTextInput = 
document.getElementById('postText');
const postTagsInput = 
document.getElementById('postTags');
// 2. Слушаем событие отправки формы (submit)
addForm.addEventListener('submit', function(event) {
    // ОТМЕНЯЕМ ПЕРЕЗАГРУЗКУ СТРАНИЦЫ
    event.preventDefault();
    // 3. Собираем данные из полей ввода
    const titleValue = postTitleInput.value.trim();
    const textValue = postTextInput.value.trim();
    if (titleValue.length < 5) {
    alert('Ошибка: Заголовок статьи должен быть не короче 5 символов!');
    return; // Останавливает выполнение функции, статья не добавится
}
if (textValue.length < 20) {
    alert('Ошибка: Описание слишком короткое. Расскажите подробнее (минимум 20 символов)!');
    return;
}
    // Если теги не введены, ставим дефолтный тег
    const tagsValue = postTagsInput.value.trim() || 
"#путешествия";
    // Формируем красивую дату для новой статьи (сегодняшний день)
    const today = new Date();
    const formattedDate = today.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const isoDate = today.toISOString().split('T')[0]; // Формат YYYY-MM-DD для тега <time>
    // 4. Создаем новый объект статьи
    const newArticle = {
        id: initialArticles.length + 1, // Генерируем новый ID
        title: titleValue,
        date: formattedDate,
        isoDate: isoDate,
        text: textValue,
        tags: tagsValue
    };
    // 5. ДОБАВЛЯЕМ СТАТЬЮ В НАШУ "БАЗУ ДАННЫХ" (в начало массива)
    initialArticles.unshift(newArticle);
    // 6. ОБНОВЛЯЕМ ИНТЕРФЕЙС (перерисовываем список статей)
    renderArticles(initialArticles);
    // 7. Очищаем поля формы для следующей записи
    addForm.reset();
});
