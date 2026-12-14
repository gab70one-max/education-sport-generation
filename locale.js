(() => {
  const words = {
    "განათლება სპორტი და თაობა": ["Education, Sport and Generation"],
    "მთავარი": ["Home"], "ჩემ შესახებ": ["About me"], "ბლოგი": ["Blog"], "კონტაქტი": ["Contact"],
    "მოძრაობა ბავშვობიდან ცხოვრების წესამდე": ["Movement: a lifelong habit from childhood"],
    "გამარჯობა, მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი. აქ ნახავ ჩემს გაკვეთილებსა და სტატიებს, რომლებსაც გამოცდილების მიხედვით გაგიზიარებ.": ["Hello, I’m Gabriel, a physical education and sports teacher. Here you’ll find lessons and articles I share from my experience."],
    "გამარჯობა, აქ ნახავ ჩემს სტატიებს, რომლებსაც გამოცდილების მიხედვით გაგიზიარებ.": ["Hello, here you’ll find my articles, which I share based on my experience."],
    "წაიკითხე ბლოგი": ["Read the blog"], "ბოლო პოსტები": ["Latest posts"],
    "აქ გამოჩნდება ადმინის პანელიდან დამატებული უახლესი პოსტები.": ["The latest posts added from the admin panel will appear here."],
    "აქ ჩანს უახლესი სტატია": ["The latest article appears here."],
    "უახლესი პოსტი": ["Latest post"], "გაგრძელება →": ["Continue reading →"], "ახალი პოსტი აქ გამოჩნდება.": ["A new post will appear here."],
    "← ახალი პოსტები": ["← Newer posts"], "ძველი პოსტები →": ["Older posts →"], "ძველი და ახალი პოსტები": ["Newer and older posts"],
    "გამარჯობა! მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი 1-დან მე-12 კლასამდე. ჩემი მიზანია, მოსწავლეებს მოძრაობა შეუყვარდეთ.": ["Hello! I’m Gabriel, a physical education and sports teacher for grades 1–12. My goal is to help students enjoy movement."],
    "ელფოსტა:": ["Email:"], "Facebook:": ["Facebook:"], "ჩემი Facebook გვერდი": ["My Facebook page"], "© განათლება სპორტი და თაობა": ["© Education, Sport and Generation"],
    "მთავარი მენიუ": ["Main menu"], "მენიუ": ["Menu"], "EN": ["EN"], "ქარ": ["KA"],
    "სტატია": ["Article"], "პოსტი იტვირთება…": ["Loading post…"], "პოსტი ვერ მოიძებნა.": ["Post not found."], "პოსტი ვერ ჩაიტვირთა. სცადე მოგვიანებით.": ["Could not load the post. Please try again later."], "← პოსტებთან დაბრუნება": ["← Back to posts"], "← ყველა პოსტი": ["← All posts"], "პოსტის გაგრძელება — განათლება სპორტი და თაობა": ["Continue reading — Education, Sport and Generation"],
    "თანამედროვე ოლიმპიური თამაშები": ["The Modern Olympic Games"], "ტესტის ბმული:": ["Test link:"],
    "ადმინის პანელი": ["Admin panel"], "საიტზე დაბრუნება": ["Back to site"], "ადმინისტრატორის შესვლა": ["Administrator login"], "შეიყვანე შენი საიტის ადმინის პაროლი.": ["Enter your site administrator password."], "პაროლი": ["Password"], "შესვლა": ["Log in"], "საიტის მართვა": ["Manage site"], "გასვლა": ["Log out"],
    "1. საიტის ლოგო": ["1. Site logo"], "აირჩიე PNG, JPG, WEBP ან GIF ლოგო (მაქსიმუმ 1 მბ). ის საიტის თავში, სახელის გვერდით გამოჩნდება.": ["Choose a PNG, JPG, WEBP, or GIF logo (up to 1 MB). It will appear beside the site name in the header."], "ლოგოს სურათი": ["Logo image"], "ლოგოს წინასწარი ხედი": ["Logo preview"], "ლოგოს შენახვა": ["Save logo"], "ლოგოს წაშლა": ["Remove logo"], "ლოგო შენახულია.": ["Logo saved."], "ლოგო წაიშალა.": ["Logo removed."], "აირჩიე PNG, JPG, WEBP ან GIF სურათი.": ["Choose a PNG, JPG, WEBP, or GIF image."], "ლოგოს ფაილი 1 მბ-ზე პატარა უნდა იყოს.": ["The logo file must be smaller than 1 MB."], "ფაილის წაკითხვა ვერ მოხერხდა.": ["Could not read the file."], "ჯერ აირჩიე ლოგოს სურათი.": ["Choose a logo image first."],
    "2. მთავარი გვერდის სათაური": ["2. Homepage text"], "დიდი სათაური": ["Main heading"], "შესავალი ტექსტი": ["Introduction"], "ღილაკის წარწერა": ["Button label"], "მთავარი ტექსტის შენახვა": ["Save homepage text"], "მთავარი გვერდის ტექსტი შენახულია.": ["Homepage text saved."],
    "3. პოსტების მართვა": ["3. Manage posts"], "პოსტების სექციის სათაური და აღწერა": ["Posts section heading and description"], "სათაური": ["Title"], "აღწერა": ["Description"], "პოსტების ტექსტის შენახვა": ["Save posts section text"], "პოსტების სათაური და აღწერა შენახულია.": ["Posts heading and description saved."], "ახალი პოსტი": ["New post"], "კატეგორია (არასავალდებულო)": ["Category (optional)"], "ცარიელი დატოვე, თუ კატეგორია არ გჭირდება": ["Leave blank if you do not need a category"], "ტექსტი": ["Text"], "ბმულის დასამატებლად ტექსტში ჩასვი სრული მისამართი, მაგალითად: https://example.com": ["To add a link, paste the full address into the text, for example: https://example.com"], "შენახვა": ["Save"], "გაუქმება": ["Cancel"], "შეავსე პოსტის ტექსტი.": ["Enter the post text."], "პოსტები ჯერ არ არის.": ["There are no posts yet."], "რედაქტირება": ["Edit"], "წაშლა": ["Delete"], "პოსტის რედაქტირება": ["Edit post"], "წავშალო ეს პოსტი?": ["Delete this post?"], "შენახულია.": ["Saved."], "შეცდომა": ["Error"], "შენახვისას შეცდომა": ["Error saving"],
    "4. ჩემ შესახებ": ["4. About me"], "„ჩემ შესახებ“ ტექსტის შენახვა": ["Save About me text"], "„ჩემ შესახებ“ ტექსტი შენახულია.": ["About me text saved."], "5. კონტაქტი": ["5. Contact"], "ელფოსტა": ["Email"], "Facebook-ის ბმულის ტექსტი": ["Facebook link text"], "Facebook-ის ბმული (https://-ით)": ["Facebook link (must start with https://)"], "ქვედა საავტორო წარწერა": ["Footer copyright text"], "კონტაქტის შენახვა": ["Save contact details"], "კონტაქტის ტექსტები შენახულია.": ["Contact details saved."],
    "გამოხვედი.": ["You have logged out."], "მთავარი გვერდის ტექსტის წაკითხვა ვერ მოხერხდა.": ["Could not read the homepage text."], "შეავსე ყველა შესაბამისი ტექსტის ველი.": ["Please fill in all required text fields."], "შეიყვანე ელფოსტის სწორი მისამართი.": ["Enter a valid email address."], "Facebook-ის ბმული უნდა იწყებოდეს https://-ით.": ["The Facebook link must start with https://."],
    "პოსტების ჩატვირთვა ვერ მოხერხდა.": ["Could not load posts."], "მოთხოვნის მონაცემები ვერ წავიკითხე.": ["Could not read the request data."], "მოთხოვნა უარყოფილია.": ["Request denied."], "არსებული ტექსტის წაკითხვა ვერ მოხერხდა.": ["Could not read the saved text."], "ერთ-ერთი ველი დასაშვებზე გრძელია.": ["One of the fields is too long."], "შესანახი ტექსტი ვერ ვიპოვე.": ["No text to save was found."]
  };
  const langs = { ka: 0, en: 1 };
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
    document.querySelectorAll('[data-post-date]').forEach(el => { const time = Number(el.dataset.postDate); if (Number.isFinite(time)) { const formatted = new Date(time).toLocaleDateString(lang === 'ka' ? 'ka-GE' : 'en-US'); if (el.textContent !== formatted) el.textContent = formatted; } });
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
