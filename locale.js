(() => {
  const words = {
    "განათლება სპორტი და თაობა": ["Education, Sport and Generation", "Образование, спорт и поколение"],
    "მთავარი": ["Home", "Главная"], "ჩემ შესახებ": ["About me", "Обо мне"], "ბლოგი": ["Blog", "Блог"], "კონტაქტი": ["Contact", "Контакты"],
    "მოძრაობა ბავშვობიდან ცხოვრების წესამდე": ["Movement: a lifelong habit from childhood", "Движение: привычка на всю жизнь с детства"],
    "გამარჯობა, მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი. აქ ნახავ ჩემს გაკვეთილებსა და სტატიებს, რომლებსაც გამოცდილების მიხედვით გაგიზიარებ.": ["Hello, I’m Gabriel, a physical education and sports teacher. Here you’ll find lessons and articles I share from my experience.", "Здравствуйте! Я Габриэль, учитель физкультуры и спорта. Здесь вы найдёте мои уроки и статьи, которыми я делюсь на основе своего опыта."],
    "გამარჯობა, აქ ნახავ ჩემს სტატიებს, რომლებსაც გამოცდილების მიხედვით გაგიზიარებ.": ["Hello, here you’ll find my articles, which I share based on my experience.", "Здравствуйте! Здесь вы найдёте мои статьи, которыми я делюсь на основе своего опыта."],
    "წაიკითხე ბლოგი": ["Read the blog", "Читать блог"], "ბოლო პოსტები": ["Latest posts", "Последние публикации"],
    "აქ გამოჩნდება ადმინის პანელიდან დამატებული უახლესი პოსტები.": ["The latest posts added from the admin panel will appear here.", "Здесь появятся новые публикации, добавленные через панель администратора."],
    "აქ ჩანს უახლესი სტატია": ["The latest article appears here.", "Здесь отображается последняя статья."],
    "უახლესი პოსტი": ["Latest post", "Новая публикация"], "გაგრძელება →": ["Continue reading →", "Читать далее →"], "ახალი პოსტი აქ გამოჩნდება.": ["A new post will appear here.", "Здесь появится новая публикация."],
    "← ახალი პოსტები": ["← Newer posts", "← Новее"], "ძველი პოსტები →": ["Older posts →", "Старее →"], "ძველი და ახალი პოსტები": ["Newer and older posts", "Новые и старые публикации"],
    "ჩემ შესახებ": ["About me", "Обо мне"], "გამარჯობა! მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი 1-დან მე-12 კლასამდე. ჩემი მიზანია, მოსწავლეებს მოძრაობა შეუყვარდეთ.": ["Hello! I’m Gabriel, a physical education and sports teacher for grades 1–12. My goal is to help students enjoy movement.", "Здравствуйте! Я Габриэль, учитель физкультуры и спорта в 1–12 классах. Моя цель — помочь ученикам полюбить движение."],
    "ელფოსტა:": ["Email:", "Эл. почта:"], "Facebook:": ["Facebook:", "Facebook:"], "ჩემი Facebook გვერდი": ["My Facebook page", "Моя страница Facebook"], "© განათლება სპორტი და თაობა": ["© Education, Sport and Generation", "© Образование, спорт и поколение"],
    "მთავარი მენიუ": ["Main menu", "Главное меню"], "მენიუ": ["Menu", "Меню"], "EN": ["EN", "EN"], "ქარ": ["KA", "КА"],
    "სტატია": ["Article", "Статья"], "პოსტი იტვირთება…": ["Loading post…", "Загрузка публикации…"], "პოსტი ვერ მოიძებნა.": ["Post not found.", "Публикация не найдена."], "პოსტი ვერ ჩაიტვირთა. სცადე მოგვიანებით.": ["Could not load the post. Please try again later.", "Не удалось загрузить публикацию. Попробуйте позже."], "← პოსტებთან დაბრუნება": ["← Back to posts", "← К публикациям"], "← ყველა პოსტი": ["← All posts", "← Все публикации"], "პოსტის გაგრძელება — განათლება სპორტი და თაობა": ["Continue reading — Education, Sport and Generation", "Продолжение — Образование, спорт и поколение"],
    "თანამედროვე ოლიმპიური თამაშები": ["The Modern Olympic Games", "Современные Олимпийские игры"], "ტესტის ბმული:": ["Test link:", "Ссылка на тест:"],
    "ადმინის პანელი": ["Admin panel", "Панель администратора"], "საიტზე დაბრუნება": ["Back to site", "Вернуться на сайт"], "ადმინისტრატორის შესვლა": ["Administrator login", "Вход администратора"], "შეიყვანე შენი საიტის ადმინის პაროლი.": ["Enter your site administrator password.", "Введите пароль администратора сайта."], "პაროლი": ["Password", "Пароль"], "შესვლა": ["Log in", "Войти"], "საიტის მართვა": ["Manage site", "Управление сайтом"], "გასვლა": ["Log out", "Выйти"],
    "1. საიტის ლოგო": ["1. Site logo", "1. Логотип сайта"], "აირჩიე PNG, JPG, WEBP ან GIF ლოგო (მაქსიმუმ 1 მბ). ის საიტის თავში, სახელის გვერდით გამოჩნდება.": ["Choose a PNG, JPG, WEBP, or GIF logo (up to 1 MB). It will appear beside the site name in the header.", "Выберите логотип PNG, JPG, WEBP или GIF (до 1 МБ). Он появится рядом с названием сайта в шапке."], "ლოგოს სურათი": ["Logo image", "Изображение логотипа"], "ლოგოს წინასწარი ხედი": ["Logo preview", "Предпросмотр логотипа"], "ლოგოს შენახვა": ["Save logo", "Сохранить логотип"], "ლოგოს წაშლა": ["Remove logo", "Удалить логотип"], "ლოგო შენახულია.": ["Logo saved.", "Логотип сохранён."], "ლოგო წაიშალა.": ["Logo removed.", "Логотип удалён."], "აირჩიე PNG, JPG, WEBP ან GIF სურათი.": ["Choose a PNG, JPG, WEBP, or GIF image.", "Выберите изображение PNG, JPG, WEBP или GIF."], "ლოგოს ფაილი 1 მბ-ზე პატარა უნდა იყოს.": ["The logo file must be smaller than 1 MB.", "Файл логотипа должен быть меньше 1 МБ."], "ფაილის წაკითხვა ვერ მოხერხდა.": ["Could not read the file.", "Не удалось прочитать файл."], "ჯერ აირჩიე ლოგოს სურათი.": ["Choose a logo image first.", "Сначала выберите изображение логотипа."],
    "2. მთავარი გვერდის სათაური": ["2. Homepage text", "2. Текст главной страницы"], "დიდი სათაური": ["Main heading", "Главный заголовок"], "შესავალი ტექსტი": ["Introduction", "Вступительный текст"], "ღილაკის წარწერა": ["Button label", "Текст кнопки"], "მთავარი ტექსტის შენახვა": ["Save homepage text", "Сохранить текст главной страницы"], "მთავარი გვერდის ტექსტი შენახულია.": ["Homepage text saved.", "Текст главной страницы сохранён."],
    "3. პოსტების მართვა": ["3. Manage posts", "3. Управление публикациями"], "პოსტების სექციის სათაური და აღწერა": ["Posts section heading and description", "Заголовок и описание раздела публикаций"], "სათაური": ["Title", "Заголовок"], "აღწერა": ["Description", "Описание"], "პოსტების ტექსტის შენახვა": ["Save posts section text", "Сохранить текст раздела публикаций"], "პოსტების სათაური და აღწერა შენახულია.": ["Posts heading and description saved.", "Заголовок и описание публикаций сохранены."], "ახალი პოსტი": ["New post", "Новая публикация"], "კატეგორია (არასავალდებულო)": ["Category (optional)", "Категория (необязательно)"], "ცარიელი დატოვე, თუ კატეგორია არ გჭირდება": ["Leave blank if you do not need a category", "Оставьте пустым, если категория не нужна"], "ტექსტი": ["Text", "Текст"], "ბმულის დასამატებლად ტექსტში ჩასვი სრული მისამართი, მაგალითად: https://example.com": ["To add a link, paste the full address into the text, for example: https://example.com", "Чтобы добавить ссылку, вставьте полный адрес в текст, например: https://example.com"], "შენახვა": ["Save", "Сохранить"], "გაუქმება": ["Cancel", "Отмена"], "შეავსე პოსტის ტექსტი.": ["Enter the post text.", "Введите текст публикации."], "პოსტები ჯერ არ არის.": ["There are no posts yet.", "Публикаций пока нет."], "რედაქტირება": ["Edit", "Редактировать"], "წაშლა": ["Delete", "Удалить"], "პოსტის რედაქტირება": ["Edit post", "Редактировать публикацию"], "წავშალო ეს პოსტი?": ["Delete this post?", "Удалить эту публикацию?"], "შენახულია.": ["Saved.", "Сохранено."], "შეცდომა": ["Error", "Ошибка"], "შენახვისას შეცდომა": ["Error saving", "Ошибка при сохранении"],
    "4. ჩემ შესახებ": ["4. About me", "4. Обо мне"], "„ჩემ შესახებ“ ტექსტის შენახვა": ["Save About me text", "Сохранить текст раздела «Обо мне»"], "„ჩემ შესახებ“ ტექსტი შენახულია.": ["About me text saved.", "Текст раздела «Обо мне» сохранён."], "5. კონტაქტი": ["5. Contact", "5. Контакты"], "ელფოსტა": ["Email", "Эл. почта"], "Facebook-ის ბმულის ტექსტი": ["Facebook link text", "Текст ссылки Facebook"], "Facebook-ის ბმული (https://-ით)": ["Facebook link (must start with https://)", "Ссылка Facebook (должна начинаться с https://)"], "ქვედა საავტორო წარწერა": ["Footer copyright text", "Авторская подпись внизу страницы"], "კონტაქტის შენახვა": ["Save contact details", "Сохранить контакты"], "კონტაქტის ტექსტები შენახულია.": ["Contact details saved.", "Контактные данные сохранены."],
    "გამოხვედი.": ["You have logged out.", "Вы вышли из системы."], "მთავარი გვერდის ტექსტის წაკითხვა ვერ მოხერხდა.": ["Could not read the homepage text.", "Не удалось прочитать текст главной страницы."], "შეავსე ყველა შესაბამისი ტექსტის ველი.": ["Please fill in all required text fields.", "Заполните все обязательные текстовые поля."], "შეიყვანე ელფოსტის სწორი მისამართი.": ["Enter a valid email address.", "Введите правильный адрес электронной почты."], "Facebook-ის ბმული უნდა იწყებოდეს https://-ით.": ["The Facebook link must start with https://.", "Ссылка Facebook должна начинаться с https://."], "ახალი პოსტი აქ გამოჩნდება.": ["A new post will appear here.", "Здесь появится новая публикация."], "პოსტების ჩატვირთვა ვერ მოხერხდა.": ["Could not load posts.", "Не удалось загрузить публикации."], "მოთხოვნის მონაცემები ვერ წავიკითხე.": ["Could not read the request data.", "Не удалось прочитать данные запроса."], "მოთხოვნა უარყოფილია.": ["Request denied.", "Запрос отклонён."], "არსებული ტექსტის წაკითხვა ვერ მოხერხდა.": ["Could not read the saved text.", "Не удалось прочитать сохранённый текст."], "ერთ-ერთი ველი დასაშვებზე გრძელია.": ["One of the fields is too long.", "Одно из полей слишком длинное."], "შესანახი ტექსტი ვერ ვიპოვე.": ["No text to save was found.", "Не найден текст для сохранения."]
  };
  const langs = { ka: 0, en: 1, ru: 2 };
  const reverse = new Map();
  for (const [ka, values] of Object.entries(words)) for (let i = 0; i < values.length; i++) reverse.set(values[i], ka);
  const get = () => localStorage.getItem('site-language') || 'ka';
  function apply(lang = get()) {
    if (!langs.hasOwnProperty(lang)) lang = 'ka';
    localStorage.setItem('site-language', lang);
    document.documentElement.lang = lang;
    document.title = translate(document.title, lang);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,textarea')) continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;
      const key = reverse.get(trimmed) || trimmed;
      const translated = translate(key, lang);
      if (translated !== trimmed) node.nodeValue = raw.replace(trimmed, translated);
    }
    document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
      for (const attr of ['placeholder', 'aria-label', 'title']) if (el.hasAttribute(attr)) el.setAttribute(attr, translate(el.getAttribute(attr), lang));
    });
    document.querySelectorAll('[data-post-date]').forEach(el => { const time = Number(el.dataset.postDate); if (Number.isFinite(time)) { const formatted = new Date(time).toLocaleDateString(lang === 'ka' ? 'ka-GE' : lang === 'ru' ? 'ru-RU' : 'en-US'); if (el.textContent !== formatted) el.textContent = formatted; } });
    document.querySelectorAll('#languageSelect').forEach(select => { select.value = lang; });
  }
  function translate(text, lang) {
    const ka = reverse.get(text) || text;
    const values = words[ka];
    return values ? (lang === 'ka' ? ka : values[langs[lang] - 1]) : ka;
  }
  window.applySiteLanguage = apply;
  window.siteLanguage = get;
  document.addEventListener('change', event => { if (event.target && event.target.id === 'languageSelect') apply(event.target.value); });
  new MutationObserver(() => apply()).observe(document.body, { childList: true, subtree: true, characterData: true });
  apply();
})();
