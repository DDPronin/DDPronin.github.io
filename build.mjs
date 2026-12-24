import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(await readFile(join(root, 'site.json'), 'utf8'));
const cv = JSON.parse(await readFile(join(root, 'cv.json'), 'utf8'));
const base = config.url.replace(/\/$/, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const urls = {
  hse: 'https://www.hse.ru/org/persons/848712523/',
  scholar: 'https://scholar.google.com/citations?user=V0GgjkYAAAAJ',
  orcid: 'https://orcid.org/0009-0001-0521-1849',
  github: 'https://github.com/DDPronin',
  media: 'https://sysblok.ru/author/dmitrii_pronin/',
  telegram: 'https://t.me/DDPronin',
  habr: 'https://habr.com/ru/users/ddpronin/',
  rankPaper: 'https://doi.org/10.1093/llc/fqag072',
  rankPreprint: 'https://arxiv.org/abs/2604.19499',
  rankCode: 'https://github.com/DDPronin/Rank-Turbulence-Delta',
  gwasPaper: 'https://arxiv.org/abs/2606.09543',
  gwasCode: 'https://github.com/DDPronin/GWAS-stylometry',
};
const text = {
  en: {
    name: 'Dmitry Pronin', nav: ['Research', 'Publications', 'Writing', 'Contact'],
    skip: 'Skip to content', menu: 'Menu',
    role: 'Researcher and software developer at HSE University and Bauman Moscow State Technical University',
    intro: 'I study how word choice reveals who wrote a text. I develop methods in stylometry that explain which words led an algorithm to pick one author over another.',
    about: 'About me', profiles: 'Profiles and writing',
    bio: 'I develop research software at HSE University’s School of Philological Studies and teach on the Literature and Digital Humanities course as a visiting lecturer. I also lead a team of developers at the Research and Education Center at Bauman Moscow State Technical University.',
    bio2: 'Together with Evgeny Kazartsev, I work on interpretable stylometric methods. I also contribute to SOCIOLIT and PROZIMETRON and write practical guides to computational text analysis.',
    cv: 'CV', cvLink: 'Academic CV', portraitAlt: 'Dmitry Pronin',
    platformLabel: 'Research platform', platformTitle: 'SOCIOLIT',
    platformIntro: 'Tools for studying Russian literature and its relationship with society.',
    platformBody: 'SOCIOLIT is a project of HSE University’s School of Philological Studies. It brings together texts and tools for exploring word use, comparing corpora, and analysing sentiment through a web interface.',
    platformRole: 'As a core developer, I work on analytical modules, corpus processing, APIs, and interfaces for researchers.',
    platformFeatures: ['Search for words and lemmas in literary corpora', 'Compare word distributions across groups of texts', 'Explore word frequencies and the emotional tone of a text'],
    platformLink: 'Explore SOCIOLIT',
    affiliation: 'HSE University', location: 'School of Philological Studies',
    research: 'Research', journal: 'Digital Scholarship in the Humanities · 2026', preprint: 'DH2026 presentation',
    publications: 'Selected publications', allPubs: 'Full list on Google Scholar', authors: 'Dmitry Pronin and Evgeny Kazartsev',
    paper: 'Publisher', open: 'Open preprint', code: 'Code & notebooks',
    writing: 'Guides and esseys', writingSub: 'On language, literature, and neural networks.',
    guides: [
      ['What distance measures reveal: from kNN and k-means to stylometry', 'Explainer · September 2026', 'https://habr.com/ru/articles/1088162/', 'How feature contributions explain decisions in kNN and k-means and help interpret comparisons between texts.', 'Habr · In Russian'],
      ['A practical guide to sentiment analysis', 'Tutorial · December 2024', 'https://sysblok.ru/courses/kak-provesti-analiz-tonalnosti-teksta/', 'How to chart a novel’s emotional tone with Python and a neural model, using A Hero of Our Time.'],
      ['Exporting Telegram channels with Python', 'Tutorial · August 2025', 'https://sysblok.ru/courses/kak-skachat-ves-telegram-avtomatizacija-vygruzki-kanalov-s-pomoshhju-python/', 'How to collect posts automatically and discover linked Telegram channels for media research.'],
      ['13 questions about large language models', 'Explainer · January 2026 · Co-authored', 'https://sysblok.ru/ai/llm/', 'Why language models can write code, struggle to count letters, and sometimes produce unexpected answers.'],
      ['The scriptor is dead, long live the author!', 'Essay · December 2025', 'https://sysblok.ru/blog/blog_dmitrii_pronin/skriptor-umer-da-zdravstvuet-avtor-est-li-mesto-chelovecheskomu-tekstu-v-jepohu-bolshih-jazykovyh-modelej/', 'Why a recognisable human voice matters amid the growing flood of AI-generated writing.'],
    ],
    allWriting: 'All writing on System Block', contact: 'Let’s talk about texts.',
    contactBody: 'For questions about my research, collaboration, or teaching, email me at the address below. You can also find me on Telegram.',
    updated: 'Updated September 2026', back: 'All research', question: 'The question', method: 'The approach',
    figure: 'Reading the figure', limits: 'What the result can tell us', start: 'Try it on your texts',
    next: 'Related research', bib: 'Citation', copy: 'Copy BibTeX', copied: 'Copied',
    fullSize: 'Open full-size figure', source: 'Figure source', data: 'Research figures are reproduced from the authors’ project repositories.',
  },
  ru: {
    name: 'Дмитрий Пронин', nav: ['Исследования', 'Публикации', 'Материалы', 'Контакты'],
    skip: 'Перейти к содержанию', menu: 'Меню',
    role: 'Исследователь и разработчик в НИУ ВШЭ и МГТУ им. Баумана',
    intro: 'Изучаю, по каким словам можно узнать автора текста. Разрабатываю методы стилометрии, которые помогают объяснить, почему алгоритм выбрал именно этого автора.',
    about: 'Обо мне', profiles: 'Профили и тексты',
    bio: 'Работаю программистом и приглашенным преподавателем в Школе филологических наук НИУ ВШЭ. Участвую в преподавании курса "Литература и цифровая гуманитаристика". В Научно-образовательном центре при МГТУ им. Н. Э. Баумана руковожу командой разработчиков.',
    bio2: 'Вместе с Евгением Казарцевым занимаюсь интерпретируемыми методами стилометрии. Участвую в разработке СОЦИОЛИТа и ПРОЗИМЕТРОНа, пишу практические руководства по компьютерному анализу текста.',
    cv: 'CV', cvLink: 'Резюме', portraitAlt: 'Дмитрий Пронин',
    platformLabel: 'Исследовательская платформа', platformTitle: 'СОЦИОЛИТ',
    platformIntro: 'Инструменты для изучения русской литературы и её связи с обществом.',
    platformBody: 'СОЦИОЛИТ — проект Школы филологических наук НИУ ВШЭ. Платформа объединяет тексты и инструменты, с помощью которых можно изучать словоупотребление, сравнивать корпуса и анализировать тональность произведений через веб-интерфейс.',
    platformRole: 'Как один из основных разработчиков, занимаюсь аналитическими модулями, обработкой корпусов, API и интерфейсами для исследователей.',
    platformFeatures: ['Поиск слов и лемм в литературных корпусах', 'Сравнение распределений слов в группах текстов', 'Изучение частот слов и эмоциональной тональности текста'],
    platformLink: 'Открыть СОЦИОЛИТ',
    affiliation: 'НИУ ВШЭ', location: 'Школа филологических наук',
    research: 'Исследования', journal: 'Digital Scholarship in the Humanities · 2026', preprint: 'Доклад на DH2026',
    publications: 'Избранные публикации', allPubs: 'Полный список в Google Scholar', authors: 'Дмитрий Пронин и Евгений Казарцев',
    paper: 'У издателя', open: 'Открытый препринт', code: 'Код и ноутбуки',
    writing: 'Разборы и эссе', writingSub: 'О языке, литературе и нейросетях.',
    guides: [
      ['Что скрывают в себе меры расстояния: от kNN и k‑means до стилометрии', 'Разбор · сентябрь 2026', 'https://habr.com/ru/articles/1088162/', 'Как по вкладам отдельных признаков понять решения kNN и k‑means и интерпретировать сравнение текстов.', 'Хабр'],
      ['Как провести анализ тональности текста', 'Руководство · декабрь 2024', 'https://sysblok.ru/courses/kak-provesti-analiz-tonalnosti-teksta/', 'Как построить кривую эмоциональной тональности книги с помощью Python и нейросети на примере «Героя нашего времени».'],
      ['Как скачать весь Telegram: выгрузка каналов с Python', 'Руководство · август 2025', 'https://sysblok.ru/courses/kak-skachat-ves-telegram-avtomatizacija-vygruzki-kanalov-s-pomoshhju-python/', 'Как автоматически собирать посты и находить связанные Telegram-каналы для исследования медиасреды.'],
      ['13 стыдных вопросов про LLM', 'Объясняющий материал · январь 2026 · в соавторстве', 'https://sysblok.ru/ai/llm/', 'Почему языковые модели пишут код, ошибаются в подсчёте букв и порой дают неожиданные ответы.'],
      ['Скриптор умер, да здравствует автор!', 'Эссе · декабрь 2025', 'https://sysblok.ru/blog/blog_dmitrii_pronin/skriptor-umer-da-zdravstvuet-avtor-est-li-mesto-chelovecheskomu-tekstu-v-jepohu-bolshih-jazykovyh-modelej/', 'Почему в потоке нейросетевых текстов нам всё важнее слышать живой авторский голос.'],
    ],
    allWriting: 'Все тексты в «Системном Блоке»', contact: 'Давайте поговорим о текстах.',
    contactBody: 'По вопросам исследований, совместных проектов и преподавания напишите мне на электронную почту. Также со мной можно связаться в Telegram.',
    updated: 'Обновлено в сентябре 2026', back: 'Все исследования', question: 'Исследовательский вопрос', method: 'Как устроен подход',
    figure: 'Как читать график', limits: 'Что можно заключить', start: 'Попробовать на своих текстах',
    next: 'Ещё одно исследование', bib: 'Как цитировать', copy: 'Скопировать BibTeX', copied: 'Скопировано',
    fullSize: 'Открыть график в полном размере', source: 'Источник графика', data: 'Научные графики взяты из репозиториев авторов исследований.',
  },
};

const research = {
  rank: {
    slug: 'rank-turbulence-delta', title: 'Rank-Turbulence Delta', year: '2026',
    formal: 'Rank-Turbulence Delta and interpretable approaches to stylometric Delta measures',
    venue: 'Digital Scholarship in the Humanities, 41(3), 1616–1630.',
    article: urls.rankPaper, preprint: urls.rankPreprint, code: urls.rankCode,
    image: 'rank-russian.png', imageWidth: 4457, imageHeight: 3120,
    imageSource: 'https://github.com/DDPronin/Rank-Turbulence-Delta/blob/main/figures/lexical_shift_RU_unigram.png',
    bib: '@article{pronin2026rank,\n  author = {Pronin, Dmitry and Kazartsev, Evgeny},\n  title = {Rank-Turbulence Delta and interpretable approaches to stylometric Delta measures},\n  journal = {Digital Scholarship in the Humanities},\n  year = {2026},\n  volume = {41},\n  number = {3},\n  pages = {1616--1630},\n  doi = {10.1093/llc/fqag072}\n}',
    en: {
      headline: 'Which words set Dostoevsky and Tolstoy apart?',
      teaser: 'Choose a word to compare how often each writer uses it. In the paper we measure how much each word contributes to the difference in style.',
      read: 'How we compare writing styles',
      overviewTitle: 'The finding', briefTitle: 'A three-word example',
      question: 'Dostoevsky stands out for давеча (earlier today), Tolstoy for нынче (nowadays). We can trace a difference in style back to individual words and measure how much each one contributes.',
      steps: [
        ['Represent the texts', 'Build comparable frequency profiles using the same preprocessing and feature vocabulary.'],
        ['Compare the profiles', 'We start with established distances: Burrows’s Delta, Euclidean Delta, and Cosine Delta. We then test Jensen–Shannon divergence on probability distributions derived from uncentred standardized frequencies, and rank-turbulence divergence, developed by <a href="https://doi.org/10.1140/epjds/s13688-023-00386-7">P. S. Dodds and colleagues</a>, on the corresponding word rankings. These extensions yield Jensen–Shannon Delta and Rank-Turbulence Delta.'],
        ['Inspect the contributions', 'Decompose the comparison into token-level contributions, then examine how the interpretation changes with the feature set and perturbations of the data.'],
      ],
      figure: 'The figure compares the styles of Fyodor Dostoevsky and Leo Tolstoy. For each author, we average the standardized frequency vectors of his texts, then decompose the distance between the two author profiles into word-level contributions.',
      figureAfter: '<p><strong>Orange bars on the left: Dostoevsky. Blue bars on the right: Tolstoy.</strong> Bar length shows the size of a word’s contribution; its direction identifies the author whose profile gives that word greater weight. A bar pointing left does not mean a negative distance.</p><p>For example, Burrows’s Delta highlights «давеча» (earlier today) and «давешний» (from earlier today) on Dostoevsky’s side, and «шопотом» (in a whisper, as spelled in the corpus) and «нынче» (today / nowadays) on Tolstoy’s side. Each panel applies a different measure to the same author pair, so the most prominent words change. Read the panels against their own scales.</p>',
      figureCaption: 'Figure 6 from the paper. Word contributions to the difference between Dostoevsky (orange, left) and Tolstoy (blue, right); Rank-Turbulence Delta uses α = 1.',
      alt: 'Four word-contribution charts comparing Dostoevsky, orange bars on the left, and Tolstoy, blue bars on the right: Burrows, Cosine, Jensen–Shannon, and Rank-Turbulence Delta.',
      limits: 'The study evaluates several languages and examines the stability of the explanations. A distance and its decomposition depend on the corpus, preprocessing, and feature selection. A highly ranked contribution is a feature of this comparison; interpreting it as a literary trait still requires reading the texts.',
      start: 'The repository contains notebooks, dependencies, and reproduction instructions. Begin with a supplied analysis, inspect the frequency profiles and contribution plots, then adapt the pipeline to a corpus whose composition you understand.',
    },
    ru: {
      headline: 'Какие слова отличают Достоевского от Толстого?',
      teaser: 'Выберите слово и сравните, как часто оно встречается у каждого писателя. В исследовании мы измерили, насколько каждое слово влияет на разницу между стилями.',
      read: 'Как мы сравниваем стили',
      overviewTitle: 'Что мы нашли', briefTitle: 'Пример на трех словах',
      question: 'У Достоевского выделяется слово "давеча", у Толстого чаще встречается "нынче". Мы показали, как разложить общее различие между стилями на части и измерить вклад каждого слова.',
      steps: [
        ['Представляем тексты', 'Строим сопоставимые частотные профили: одинаковая предобработка и общий набор признаков.'],
        ['Сравниваем профили', 'Начинаем с классических расстояний: Дельты Берроуза, евклидовой и косинусной Дельты. Затем тестируем дивергенцию Jensen–Shannon на вероятностных распределениях, полученных из нецентрированных стандартизированных частот, и ранговую турбулентность, разработанную <a href="https://doi.org/10.1140/epjds/s13688-023-00386-7">P. S. Dodds и коллегами</a>, — на соответствующих рангах слов. Так получаем Jensen–Shannon Delta и Rank-Turbulence Delta.'],
        ['Изучаем вклад слов', 'Раскладываем сравнение на вклады токенов и проверяем, как меняется интерпретация при выборе признаков и изменениях данных.'],
      ],
      figure: 'На графике сравниваются стили Фёдора Достоевского и Льва Толстого. Для каждого автора усредняем стандартизированные частотные векторы его произведений, а затем раскладываем расстояние между двумя авторскими профилями на вклады слов.',
      figureAfter: '<p><strong>Оранжевые столбцы слева — Достоевский. Синие справа — Толстой.</strong> Длина столбца показывает величину вклада слова, а направление — автора, в чьём профиле это слово имеет больший вес. Столбец слева не означает отрицательного расстояния.</p><p>Например, Дельта Берроуза выделяет на стороне Достоевского «давеча» и «давешний», на стороне Толстого — «шопотом» (написание в корпусе) и «нынче». Каждая панель показывает одну и ту же пару авторов через другую меру, поэтому самые заметные слова меняются. У панелей свои шкалы: численные величины между ними напрямую несопоставимы.</p>',
      figureCaption: 'Рисунок 6 из статьи. Вклады слов в различие между Достоевским (оранжевый, слева) и Толстым (синий, справа); для Rank-Turbulence Delta α = 1.',
      alt: 'Четыре диаграммы вкладов слов: Достоевский — оранжевые столбцы слева, Толстой — синие справа. Меры: Дельта Берроуза, косинусная, Jensen–Shannon и Rank-Turbulence Delta.',
      limits: 'В работе рассматриваются несколько языков и устойчивость интерпретаций. Расстояние и его разложение зависят от корпуса, предобработки и выбора признаков. Большой вклад слова — свойство конкретного сравнения; литературоведческий вывод требует возвращения к самим текстам.',
      start: 'В репозитории есть ноутбуки, зависимости и инструкции по воспроизведению. Начните с готового анализа, изучите частотные профили и графики вкладов, затем адаптируйте обработку к корпусу с понятным вам составом.',
    },
  },
  gwas: {
    slug: 'from-genes-to-tokens', title: 'From Genes to Tokens', year: '2026',
    formal: 'From Genes to Tokens: a GWAS-inspired Approach for Interpretable Stylometric Analysis',
    venue: 'arXiv:2606.09543 · Digital Humanities 2026.',
    preprint: urls.gwasPaper, code: urls.gwasCode,
    image: 'gwas-tolstoy.png', imageWidth: 3500, imageHeight: 2500,
    imageSource: 'https://github.com/DDPronin/GWAS-stylometry/blob/main/imgs/manhattan_tolstoy.png',
    bib: '@misc{pronin2026genes,\n  author = {Pronin, Dmitry and Kazartsev, Evgeny},\n  title = {From Genes to Tokens: a GWAS-inspired Approach for Interpretable Stylometric Analysis},\n  year = {2026},\n  eprint = {2606.09543},\n  archivePrefix = {arXiv},\n  url = {https://arxiv.org/abs/2606.09543}\n}',
    en: {
      headline: 'How do we know a word is typical of a writer?',
      teaser: 'Choose a writer to see which words stood out in their books. We tested 5,000 words in each language, borrowing a statistical method from genetics.',
      read: 'How we test each word',
      overviewTitle: 'The finding', briefTitle: 'A word in context',
      question: 'Passages with more instances of чувствовать (to feel) were more likely to be by Tolstoy in our Russian corpus. The association held up even after we accounted for testing 5,000 words.',
      steps: [
        ['Build comparable profiles', 'Lemmatize the texts and divide each work into non-overlapping chunks of 10,000 lemmas. The study analyses the 5,000 most frequent lemmas in each corpus and standardizes their frequencies.'],
        ['Test one word at a time', 'Fit a separate logistic regression for each lemma: is its frequency associated with the chunk belonging to the author being studied rather than another author? The coefficient β indicates the direction and strength of that association.'],
        ['Account for thousands of tests', 'Use the Bonferroni correction to make the significance threshold stricter. For example, with 5,000 tests and an overall level of 0.05, the threshold is 0.05 / 5,000 = 0.00001.'],
        ['Check the pattern', 'Plot the word associations and compare the number of significant words with what arises after randomly shuffling authorship labels. In the paper, all three authors studied show more significant features than expected under random labelling.'],
      ],
      figure: 'This Manhattan plot shows the analysis of Leo Tolstoy against the other authors in the Russian corpus. Each point is a lemma. Its horizontal position is its index in the feature list; its height, −log₁₀(p), represents evidence against the hypothesis of no association. Higher points have smaller p-values.',
      figureCaption: 'Figure 4 from the paper: word associations with Tolstoy’s authorship. The dashed line is the significance threshold after multiple-testing correction.',
      figureAfter: '<p><strong>Green:</strong> a higher word frequency is associated with Tolstoy. <strong>Red:</strong> a higher frequency is associated with the other authors. <strong>Grey:</strong> the association does not reach the corrected significance threshold. Colour shows direction; height shows statistical evidence, not effect size.</p><p>For instance, «сказать» (to say), «чувствовать» (to feel), «увидать» (to see), and «услыхать» (to hear) appear among the positive signals. They provide concrete starting points for reading how speech and perception are represented in these texts.</p><p>The study also finds lexical signals for H. G. Wells and Hermann Hesse in the English and German corpora. These associations describe the selected corpus; separating authorship from genre or period through additional model variables is a proposed next step.</p>',
      alt: 'Manhattan plot comparing Tolstoy with other authors: green points have positive associations, red negative, and grey do not reach significance. A dashed line marks the corrected threshold.',
      start: 'The repository includes the analysis notebook, lemmatization code, dependencies, figures, and the DH2026 presentation. Start by reproducing a supplied example and checking the outcome labels and preprocessing before substituting your own texts.',
    },
    ru: {
      headline: 'Как узнать, характерно ли слово для писателя?',
      teaser: 'Выберите писателя и посмотрите, какие слова связаны с его стилем. Мы проверили по 5 000 слов в каждом языке с помощью метода из генетики.',
      read: 'Как мы проверяем каждое слово',
      overviewTitle: 'Что мы нашли', briefTitle: 'Пример со словом "чувствовать"',
      question: 'Чем чаще во фрагменте встречалось слово "чувствовать", тем вероятнее было, что текст написал Толстой. В нашем русском корпусе эта связь сохранила значимость даже после поправки на проверку 5 000 слов.',
      steps: [
        ['Готовим сопоставимые профили', 'Приводим слова к начальной форме и делим каждое произведение на непересекающиеся фрагменты по 10 000 лемм. В статье анализируем 5 000 самых частотных лемм каждого корпуса и стандартизируем их частоты.'],
        ['Проверяем каждое слово отдельно', 'Для каждой леммы строим отдельную логистическую регрессию: связана ли её частота с тем, что фрагмент принадлежит изучаемому автору, а не кому-то из остальных? Коэффициент β показывает направление и силу этой связи.'],
        ['Учитываем тысячи проверок', 'Используем поправку Бонферрони: делаем порог значимости строже с учётом числа проверок. Например, при 5 000 тестов и общем уровне 0,05 порог составит 0,05 / 5 000 = 0,00001.'],
        ['Проверяем общую картину', 'Строим карту связей слов с авторством и сравниваем число значимых слов с результатом случайного перемешивания авторских меток. Для всех трёх изученных авторов в статье значимых признаков оказалось больше, чем ожидалось при случайной разметке.'],
      ],
      figure: 'На Manhattan-графике показан анализ Льва Толстого в сравнении с остальными авторами русского корпуса. Каждая точка — лемма. По горизонтали указан её номер в списке признаков; по вертикали — −log₁₀(p), мера статистического свидетельства против гипотезы об отсутствии связи. Чем выше точка, тем меньше p-значение.',
      figureCaption: 'Рисунок 4 из статьи: связи слов с авторством Толстого. Пунктир — порог значимости после поправки на множественные проверки.',
      figureAfter: '<p><strong>Зелёный:</strong> более высокая частота слова связана с Толстым. <strong>Красный:</strong> с остальными авторами. <strong>Серый:</strong> связь не достигает скорректированного порога значимости. Цвет показывает направление связи, высота — статистическую убедительность, а не размер эффекта.</p><p>Например, среди положительных сигналов видны «сказать», «чувствовать», «увидать», «услыхать». Это конкретные отправные точки для чтения: можно исследовать, как в этих текстах передаются речь и восприятие.</p><p>В статье также выявлены лексические сигналы Герберта Уэллса и Германа Гессе в английском и немецком корпусах. Эти связи описывают выбранные данные; отделение авторства от жанра и эпохи с помощью дополнительных переменных модели предложено как следующий шаг.</p>',
      alt: 'Manhattan-график сравнения Толстого с другими авторами: зелёные точки — положительные связи, красные — отрицательные, серые не достигают значимости. Пунктир обозначает скорректированный порог.',
      start: 'В репозитории есть ноутбук анализа, код лемматизации, зависимости, иллюстрации и презентация DH2026. Сначала воспроизведите готовый пример и проверьте разметку авторства и предобработку, затем подставляйте собственные тексты.',
    },
  },
};

const pages = [];
const home = lang => lang === 'en' ? '' : 'ru/';
const route = (lang, key) => `${home(lang)}${key === 'cv' ? 'cv/' : key ? `research/${research[key].slug}/` : ''}`;
const link = (url, label, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${esc(url)}">${label}</a>`;

const favicon = rel => `<link rel="icon" href="${rel}assets/favicon.svg?v=2" type="image/svg+xml">`;

function document(lang, key, body, meta) {
  const t = text[lang], path = route(lang, key);
  const isResearch = Boolean(key && key !== 'cv');
  const depth = path.split('/').filter(Boolean).length;
  const rel = '../'.repeat(depth) || './';
  const local = p => `${rel}${p}index.html`;
  const currentUrl = base ? `${base}/${path}` : '';
  const langs = ['en', 'ru'].map(l => `<a href="${local(route(l,key))}" lang="${l}" hreflang="${l}" ${l === lang ? 'aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('');
  const schema = { '@context': 'https://schema.org', '@type': isResearch ? 'WebPage' : 'ProfilePage', name: meta.title, inLanguage: lang, ...(currentUrl ? {url: currentUrl} : {}), mainEntity: { '@type': isResearch ? 'ScholarlyArticle' : 'Person', name: isResearch ? research[key].formal : 'Dmitry Pronin', ...(isResearch ? {author: [{ '@type': 'Person', name:'Dmitry Pronin' }, {'@type':'Person',name:'Evgeny Kazartsev'}], sameAs: research[key].article || research[key].preprint} : {alternateName:'Дмитрий Пронин', email:config.email, image:base+'/assets/dmitry-pronin.jpg?v=2', sameAs:[urls.hse,urls.orcid,urls.scholar,urls.github], affiliation:{'@type':'Organization',name:'HSE University'}}) } };
  const googleTag = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-VGW93F30CH"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-VGW93F30CH');
</script>`;
  const head = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(meta.title)}</title><meta name="description" content="${esc(meta.description)}"><meta name="google-site-verification" content="-tZKN1_AK3pRdSizpO0ij21z4VwoRTKR8ajikITCX8Q"><meta name="theme-color" content="#ffffff"><meta property="og:type" content="website"><meta property="og:title" content="${esc(meta.title)}"><meta property="og:description" content="${esc(meta.description)}"><meta property="og:locale" content="${lang==='ru'?'ru_RU':'en_US'}">${currentUrl ? `<link rel="canonical" href="${currentUrl}"><meta property="og:url" content="${currentUrl}">` + ['en','ru'].map(l=>`<link rel="alternate" hreflang="${l}" href="${base}/${route(l,key)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${base}/${route('en',key)}">` : ''}${favicon(rel)}<link rel="stylesheet" href="${rel}assets/style.css?v=${key === 'cv' ? 4 : key ? 5 : 6}"><script defer src="${rel}assets/site.js${key === 'cv' ? '' : '?v=2'}"></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>${googleTag}</head>`;
  const navLabel = lang === 'ru' ? 'Основная навигация' : 'Main navigation';
  const pageLink = id => (key ? local(home(lang)) : '') + '#' + id;
  const researchLink = link(pageLink('research'),t.nav[0]);
  const publicationLink = link(pageLink('publications'),t.nav[1],'nav-publications');
  const more = [
    link(pageLink('about'), t.about),
    link(pageLink('writing'), t.nav[2]),
    link(local(route(lang,'cv')), t.cv),
    link(pageLink('contact'), t.nav[3]),
  ].join('');
  const header = key === 'cv' ? `<header class="header wrap"><a class="wordmark" href="${local(home(lang))}">${t.name}<span>Digital Humanities</span></a><nav aria-label="${lang==='ru'?'Основная навигация':'Main navigation'}">${t.nav.slice(0,3).map((label,i)=>link(`${local(home(lang))}#${['research','publications','writing'][i]}`,label)).join('')}${link(local(route(lang,'cv')),t.cv)}${link(`${local(home(lang))}#contact`,t.nav[3])}</nav><div class="languages" aria-label="${lang==='ru'?'Язык':'Language'}">${langs}</div></header>` : `
    <header class="masthead wrap">
      <a class="brand" href="${key ? local(home(lang)) : '#main'}">${key ? t.name : '<span lang="en">Digital Humanities</span>'}</a>
      <nav aria-label="${navLabel}">
        ${researchLink}${publicationLink}
        <div class="more-links">${more}</div>
        <details class="nav-menu"><summary>${t.menu}</summary><div>${publicationLink}${more}</div></details>
      </nav>
      <div class="languages" aria-label="${lang==='ru'?'Язык':'Language'}">${langs}</div>
    </header>`;
  return head + `<body${key === 'cv' ? '' : ` class="${isResearch ? 'study' : 'home'}"`}><a class="skip" href="#main">${t.skip}</a>${header}<main id="main">${body({t,rel,local})}</main><footer class="wrap footer"><span>© 2026 ${t.name}</span><span>${key === 'cv' ? t.updated : lang === 'ru' ? 'Обновлено в декабре 2026' : 'Updated December 2026'}</span><div>${link(urls.orcid,'ORCID')}${link(urls.github,'GitHub')}</div></footer></body></html>`;
}

function resourceLinks(r,t) {
  return `<div class="resource-links">${r.article?link(r.article,t.paper):''}${link(r.preprint,t.open)}${link(r.code,t.code)}</div>`;
}

const profileSymbols = await readFile(join(root,'assets/profiles.svg'),'utf8');

function profiles(lang) {
  const ru=lang==='ru';
  const labels = {
    telegram: 'Telegram', github: 'GitHub', scholar: 'Google Scholar', orcid: 'ORCID',
    hse: ru ? 'Профиль ВШЭ' : 'HSE profile', media: ru ? 'Системный Блокъ' : 'System Block',
    habr: ru ? 'Хабр' : 'Habr',
  };
  return `${profileSymbols}<div class="profiles" role="group" aria-label="${text[lang].profiles}">${Object.entries(labels).map(([id,label])=>
    `<a href="${esc(urls[id])}" aria-label="${label}"><svg width="${id==='habr'?38:23}" height="23" aria-hidden="true"><use href="#profile-${id}"/></svg><span aria-hidden="true">${label}</span></a>`
  ).join('')}</div>`;
}

// Counts from the six Russian_sample novels after trimming front matter.
// Exact word forms, pooled by author. These are not the article's Delta contributions.
const wordCounts = [
  ['давеча', 'earlier today', 269, 1],
  ['нынче', 'nowadays', 24, 386],
  ['просто', 'simply', 253, 197],
];

function frequencyExample(lang) {
  const ru=lang==='ru';
  const totals=[666846,852412];
  const writers=ru ? ['Ф. Достоевский','Л. Толстой'] : ['F. Dostoevsky','L. Tolstoy'];
  const fmt=(n,digits=0)=>n.toLocaleString(lang,{minimumFractionDigits:digits,maximumFractionDigits:digits});
  const options=wordCounts.map(([word,gloss,...counts],i)=>{
    const freq=counts.map((n,j)=>100000*n/totals[j]);
    return `<button type="button" aria-pressed="${i===0}" data-freq="${freq.join(',')}" aria-label="${ru?word:word+', '+gloss}">
      <i lang="ru">${word}</i>${ru?'':`<small>${gloss}</small>`}</button>`;
  }).join('');
  const sample=ru ? 'Употреблений на 100 000 слов, по три романа каждого автора' : 'Occurrences per 100,000 words across three novels by each author';
  return `<div class="experiment frequencies">
    <div class="choices" role="group" aria-label="${ru?'Слово для сравнения':'Choose a word'}">${options}</div>
    <p class="units">${sample}</p>
    <noscript><p>${ru?'Частоты для слова "давеча". Все числа доступны в разделе "Как считали".':'The bars show давеча (earlier today). See all counts under "How we counted".'}</p></noscript>
    <div class="bars" aria-live="polite" aria-atomic="true">${writers.map((writer,i)=>{
      const rate=wordCounts[0][i+2]*100000/totals[i];
      return `<div class="measure"><span>${writer}</span><b>${fmt(rate,1)}</b><div class="track"><div style="width:${rate*2}%"></div></div></div>`;
    }).join('')}</div>
    <details class="notes"><summary>${ru?'Как считали':'How we counted'}</summary>
      <p>${ru?'Для каждого писателя мы объединили три романа и посчитали точные формы слов без учета регистра. Чем длиннее роман, тем больше его вес. Полная шкала соответствует 50 употреблениям на 100 000 слов.':'We pooled three novels per author and counted exact word forms, ignoring case. Longer books carry more weight. The scale runs from 0 to 50 per 100,000 words.'}</p>
      <table><caption>${ru?'Число употреблений':'Raw counts'}</caption><thead><tr><th scope="col">${ru?'Слово':'Word'}</th>${writers.map(w=>`<th scope="col">${w.split(' ')[1]}</th>`).join('')}</tr></thead>
      <tbody>${wordCounts.map(([word,,d,t])=>`<tr><th scope="row" lang="ru">${word}</th><td>${d}</td><td>${t}</td></tr>`).join('')}
      <tr><th scope="row">${ru?'Всего слов':'All words'}</th>${totals.map(n=>`<td>${fmt(n)}</td>`).join('')}</tr></tbody></table>
      <p>${ru?'"Бесы", "Братья Карамазовы", "Преступление и наказание". У Толстого взяты "Анна Каренина", "Война и мир" и "Воскресение".':'Demons, The Brothers Karamazov and Crime and Punishment by Dostoevsky. Anna Karenina, War and Peace and Resurrection by Tolstoy.'}</p>
      <p>${link(urls.rankCode+'/tree/main/data/Russian_sample',ru?'Тексты романов':'Original Russian texts')}. ${ru?'Это пример на шести книгах. В статье мы сравниваем стандартизированные частоты в большем корпусе.':'This example uses six novels. In the paper we compare standardized frequencies in a larger corpus.'}</p>
    </details>
  </div>`;
}

// Examples reported in section 3, not ranked by effect size.
function authorExample(lang) {
  const ru=lang==='ru';
  const examples=[
    ['ru', ru?'Толстой':'Tolstoy', ru?'Русский корпус':'Russian corpus',
      [['чувствовать','to feel'],['сказать','to say'],['увидать','to see']]],
    ['en', ru?'Уэллс':'Wells', ru?'Английский корпус':'English corpus',
      [['empire','империя'],['tremendous','огромный'],['anyhow','во всяком случае']]],
    ['de', ru?'Гессе':'Hesse', ru?'Немецкий корпус':'German corpus',
      [['Angst',ru?'страх':'fear'],['Erinnerung',ru?'память':'memory'],['hinweg',ru?'прочь':'away']]],
  ];
  return `<div class="experiment markers">
    <div class="choices" role="group" aria-label="${ru?'Выберите писателя':'Choose an author'}">${examples.map(([,name],i)=>
      `<button type="button" aria-pressed="${i===0}" data-author="${i}">${name}</button>`).join('')}</div>
    <div class="findings" aria-live="polite" aria-atomic="true">${examples.map(([language,name,corpus,words])=>
      `<div class="finding"><strong class="fallback-name">${name}</strong><p class="units">${corpus} · ${ru?'примеры из исследования':'examples from the study'}</p>
      <ul>${words.map(([word,gloss])=>`<li><span lang="${language}">${word}</span>${lang===language?'':`<small>${gloss}</small>`}</li>`).join('')}</ul></div>`).join('')}</div>
    <details class="notes"><summary>${ru?'Что означают эти слова':'What these words tell us'}</summary>
      <p>${ru?'В каждом корпусе мы сравнили одного писателя с 24 другими. У этих слов нашлась статистическая связь с авторством даже после поправки на число проверок. По одному слову автора определить нельзя.':'We compared each writer with 24 others in the same language. These words showed an association with authorship after correction for multiple tests. A single word cannot identify the writer.'}</p>
      <p>${link('https://arxiv.org/pdf/2606.09543#page=3',ru?'Результаты в разделе 3 препринта':'Results in section 3 of the preprint')}</p>
    </details>
  </div>`;
}

function mainPage(lang) {
  const t = text[lang];
  return document(lang, null, ({rel,local}) => `
  <section class="intro-block wrap" aria-labelledby="name">
    <div class="intro-copy">
      <h1 id="name">${t.name}</h1>
      <p class="role">${t.role}</p>
      <p class="specialty">${t.intro}</p>
      <div class="contacts">${config.email ? link('mailto:'+config.email,esc(config.email)) : ''}${link(local(route(lang,'cv')),t.cvLink)}</div>
      ${profiles(lang)}
    </div>
    <div class="avatar"><img src="${rel}assets/dmitry-pronin.jpg?v=2" alt="${t.portraitAlt}" width="1179" height="1701" fetchpriority="high"></div>
  </section>
  <section class="studies" id="research" aria-label="${t.research}">
    <div class="wrap">${Object.entries(research).map(([key,r])=>{
      const c=r[lang], href=local(route(lang,key));
      return `<article id="${r.slug}" class="study-preview">
        <div class="question">
          <p class="venue" lang="en">${r.title}</p>
          <h2>${link(href,c.headline)}</h2>
          <p>${c.teaser}</p>
        </div>
        ${key==='rank'?frequencyExample(lang):authorExample(lang)}
        ${link(href,`${c.read}<span aria-hidden="true"> →</span>`,'study-link')}
      </article>`;
    }).join('')}</div>
  </section>
  <section class="about wrap" id="about" aria-labelledby="about-title"><h2 class="section-label" id="about-title">${t.about}</h2><div><p>${t.bio}</p><p>${t.bio2}</p></div><aside>${link(urls.hse,t.affiliation)}<p>${t.location}</p>${link(urls.orcid,'ORCID ↗')}</aside></section>
  <section class="wrap publications-section" id="publications"><div class="section-heading"><h2>${t.publications}</h2>${link(urls.scholar,`${t.allPubs} ↗`)}</div><div class="pub-list">${Object.values(research).map(r=>`<article class="publication"><span class="year">${r.year}</span><div><h3>${link(r.article||r.preprint,r.formal)}</h3><p>${t.authors}</p><p class="venue">${r.venue}</p>${resourceLinks(r,t)}</div></article>`).join('')}<article class="publication"><span class="year">2024</span><div><h3>${lang==='ru'?'Основы цифровой филологии: методы и принципы компьютерного анализа текста':'Основы цифровой филологии: методы и принципы компьютерного анализа текста'}</h3><p>${lang==='ru'?'Евгений Казарцев и Дмитрий Пронин':'Evgeny Kazartsev and Dmitry Pronin'}</p><p class="venue">${lang==='ru'?'Санкт-Петербург: Политехника. Книга.':'St Petersburg: Politekhnika. Book in Russian.'}</p>${link(urls.scholar,lang==='ru'?'Библиография в Google Scholar':'Bibliography on Google Scholar','read-link')}</div></article></div></section>
  <section class="platform-section wrap" id="sociolit"><div><p class="eyebrow">${t.platformLabel}</p><h2>${t.platformTitle}</h2>${link('https://sociolit.ru/',t.platformLink+' ↗','primary-link')}</div><div class="platform-copy"><p class="platform-intro">${t.platformIntro}</p><p>${t.platformBody}</p><ul>${t.platformFeatures.map(s=>`<li>${s}</li>`).join('')}</ul><p>${t.platformRole}</p></div></section>
  <section class="writing-section" id="writing"><div class="wrap"><div class="section-heading"><h2>${t.writing}</h2><p>${t.writingSub}</p></div><div class="writing-grid">${t.guides.map(([title,meta,url,description,source])=>`<article><p class="meta">${meta}</p><h3>${link(url,title+' <span aria-hidden="true">↗</span>')}</h3><p class="writing-summary">${esc(description)}</p><p class="publication-name">${source || (lang==='ru'?'Системный Блокъ':'System Block · In Russian')}</p></article>`).join('')}</div>${link(urls.media,`${t.allWriting} ↗`,'read-link')}</div></section>
  <section class="wrap contact-section" id="contact"><p class="eyebrow">${t.nav[3]}</p><h2>${t.contact}</h2><p>${t.contactBody}</p><div class="hero-links">${config.email?link('mailto:'+config.email,esc(config.email),'primary-link'):''}${link(urls.telegram,'Telegram ↗','primary-link')}${link(urls.hse,lang==='ru'?'Профиль ВШЭ ↗':'HSE profile ↗')}</div></section>`,
  {title:`${t.name} | ${lang==='ru'?'Интерпретируемая цифровая стилометрия':'Interpretable Digital Stylometry'}`,description:t.intro});
}

function cvPage(lang) {
  const c=cv[lang];
  return document(lang,'cv',({t,rel,local})=>`
  <header class="article-header wrap cv-header">${link(local(home(lang)),lang==='ru'?'← На главную':'← Home','back-link')}<p class="eyebrow">${c.title}</p><h1>${c.name}</h1><p class="cv-tagline">${c.tagline}</p><p class="cv-affiliation">${c.affiliation}</p><div class="resource-links">${link('mailto:'+config.email,esc(config.email))}${link(urls.hse,lang==='ru'?'Профиль ВШЭ':'HSE profile')}${link(urls.scholar,'Google Scholar')}${link(urls.orcid,'ORCID')}</div><div class="cv-downloads"><a class="primary-link" href="${rel}cv-files/Dmitry-Pronin-CV-${lang.toUpperCase()}.pdf" download>${lang==='ru'?'Скачать PDF':'Download PDF'} ↓</a><a href="${rel}cv-files/Dmitry-Pronin-CV-${lang.toUpperCase()}.docx" download>${lang==='ru'?'Скачать Word':'Download Word'} ↓</a></div></header>
  <div class="article-body wrap"><aside class="article-toc"><span class="section-label">${lang==='ru'?'В резюме':'CV contents'}</span><nav aria-label="${lang==='ru'?'Разделы резюме':'CV sections'}">${c.sections.map(s=>link('#'+s.id,s.title)).join('')}</nav></aside><div class="article-content cv-content"><section id="profile"><h2>${lang==='ru'?'Профиль':'Profile'}</h2><p class="lead">${c.profile}</p><p class="cv-interests">${c.interests}</p></section>${c.sections.map(s=>`<section id="${s.id}"><h2>${s.title}</h2>${s.entries.map(e=>`<article class="cv-entry">${e.title?`<div class="cv-entry-heading"><h3>${e.title}</h3>${e.date?`<span>${e.date}</span>`:''}</div>`:''}${e.subtitle?`<p class="cv-subtitle">${e.subtitle}</p>`:''}${e.body?`<p>${e.body}</p>`:''}${e.items?`<ul>${e.items.map(i=>`<li>${i}</li>`).join('')}</ul>`:''}${e.url?link(e.url,e.linkLabel+' ↗','read-link'):''}</article>`).join('')}</section>`).join('')}</div></div>`, {title:`${c.name} — ${c.title}`,description:c.profile});
}

function deltaDemo(ru) {
  const values = ru ? ['давеча','шепотом','и'] : ['earlier today','in a whisper','and'];
  return `<div class="demo delta-demo">
    <h3>${ru?'Из чего складывается расстояние?':'What makes up the distance?'}</h3>
    <p>${ru?'Возьмем два условных текста. Снимите отметку у слова, чтобы убрать его вклад. Числа здесь учебные.':'Consider two imaginary texts. Uncheck a word to remove its contribution. The numbers are illustrative.'}</p>
    <table><caption>${ru?'Частоты в общей шкале':'Standardized frequencies'}</caption>
      <thead><tr><th scope="col">${ru?'Слово':'Word'}</th><th scope="col">T₁</th><th scope="col">T₂</th><th scope="col">${ru?'Вклад':'Gap'}</th></tr></thead>
      <tbody>${[[2,0],[0,1],[0.5,0.5]].map(([a,b],i)=>`<tr>
        <th scope="row"><label><input type="checkbox" checked value="${Math.abs(a-b)}">${values[i]}</label></th>
        <td>${a.toLocaleString(ru?'ru':'en')}</td><td>${b.toLocaleString(ru?'ru':'en')}</td><td>${Math.abs(a-b)}</td>
      </tr>`).join('')}</tbody>
    </table>
    <div class="sum"><span>${ru?'Расстояние':'Distance'}</span><output aria-live="polite">2 + 1 + 0 = 3</output></div>
    <div class="track" aria-hidden="true"><div style="width:100%"></div></div>
    <p class="hint">${ru?'У слова "и" обе частоты одинаковы. Уберите его и расстояние останется прежним.':'The last word occurs equally often on this scale. Removing it leaves the distance unchanged.'}</p>
  </div>`;
}

function correctionDemo(ru) {
  const format=n=>n.toLocaleString(ru?'ru':'en',{maximumFractionDigits:6});
  return `<div class="demo correction-demo">
    <h3>${ru?'Одно слово или пять тысяч?':'One word or five thousand?'}</h3>
    <p>${ru?'Допустим, для одного слова мы получили <i>p</i> = 0,001. Выберите, сколько слов мы проверяем одновременно.':'Suppose one word has a <i>p</i>-value of 0.001. Choose how many words we test at the same time.'}</p>
    <div class="choices" role="group" aria-label="${ru?'Число проверок':'Number of tests'}">${[1,100,5000].map(n=>
      `<button type="button" aria-pressed="${n===1}" data-tests="${n}">${format(n)} ${ru?n===1?'слово':'слов':n===1?'word':'words'}</button>`).join('')}</div>
    <noscript><p>${ru?'При 5 000 проверок порог составит 0,00001. Значение 0,001 его превышает.':'With 5,000 tests the threshold is 0.00001. A p-value of 0.001 exceeds it.'}</p></noscript>
    <div class="cutoff" aria-live="polite" aria-atomic="true">
      <span>${ru?'Порог значимости':'Significance threshold'}</span>
      <output>${format(0.05)} ÷ 1 = ${format(0.05)}</output>
      <p data-pass>${ru?'Значение p ниже порога. Связь считаем значимой.':'The p-value is below the threshold. The association is significant.'}</p>
      <p data-fail hidden>${ru?'Значение p выше порога. Данных для вывода о связи недостаточно.':'The p-value exceeds the threshold. We lack evidence of an association.'}</p>
    </div>
    <p class="hint">${ru?'Это условный пример. Поправка Бонферрони делит общий уровень значимости на число проверок. Чем больше слов, тем строже порог.':'This is a hypothetical example. The Bonferroni correction divides the overall significance level by the number of tests. More words mean a stricter threshold.'}</p>
  </div>`;
}

function rankBrief(lang,c) {
  const ru=lang==='ru';
  const math=(label,body)=>`<div class="equation"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="${esc(label)}">${body}</math></div>`;
  const z=(author)=>`<msubsup><mi>z</mi><mi>i</mi><mrow><mo>(</mo><mn>${author}</mn><mo>)</mo></mrow></msubsup>`;
  const p=(author)=>`<msubsup><mi>p</mi><mi>i</mi><mrow><mo>(</mo><mn>${author}</mn><mo>)</mo></mrow></msubsup>`;
  const sigma='<msub><mi>σ</mi><mi>i</mi></msub>';
  const sum='<munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover>';
  const delta='<mrow><mi>Δ</mi><mo>(</mo><msub><mi>T</mi><mn>1</mn></msub><mo>,</mo><msub><mi>T</mi><mn>2</mn></msub><mo>)</mo></mrow>';
  const contribution='<msub><mi>δ</mi><mi>i</mi></msub>';
  const distance=math(ru?'Дельта равна сумме абсолютных разностей стандартизированных частот слов в двух текстах':'Delta is the sum of absolute differences between standardized word frequencies in two texts',`${delta}<mo>=</mo>${sum}<mrow><mo>|</mo>${z(1)}<mo>−</mo>${z(2)}<mo>|</mo></mrow>`);
  const standard=math(ru?'Стандартизированная частота: из частоты слова вычитаем среднюю по корпусу и делим на стандартное отклонение':'Standardized frequency: subtract the corpus mean from the word frequency and divide by its standard deviation',`${z(1)}<mo>=</mo><mfrac><mrow>${p(1)}<mo>−</mo><msub><mi>μ</mi><mi>i</mi></msub></mrow>${sigma}</mfrac>`);
  const parts=math(ru?'Вклад слова равен модулю разности его частот, делённой на стандартное отклонение':'A word’s contribution is its absolute frequency difference divided by its standard deviation',`${contribution}<mo>=</mo><mrow><mo>|</mo>${z(1)}<mo>−</mo>${z(2)}<mo>|</mo></mrow><mo>=</mo><mfrac><mrow><mo>|</mo>${p(1)}<mo>−</mo>${p(2)}<mo>|</mo></mrow>${sigma}</mfrac>`);
  const total=math(ru?'Дельта равна сумме вкладов всех выбранных слов':'Delta equals the sum of all selected word contributions',`${delta}<mo>=</mo>${sum}${contribution}`);
  return `<section id="brief"><h2>${c.briefTitle}</h2>${ru?`
    <p>Если в одном романе слово встретилось 15 раз, а в другом 30, имеет значение и длина книг. Начнем с числа употреблений на одинаковый объем текста. Затем учтем, насколько сильно частота каждого слова обычно меняется от книги к книге.</p>
    <p>Представим, что разница в 15 употреблений на 100 000 слов для одного слова обычна, а для другого велика. Дельта Берроуза учитывает это различие. Мы измеряем каждый разрыв в единицах стандартного отклонения и складываем полученные величины.</p>
    ${deltaDemo(ru)}
    <p>Можно заглянуть внутрь итогового числа и увидеть, какие слова увеличили расстояние сильнее всего. В статье мы сделали это для нескольких мер. Например, в Rank-Turbulence Delta важно, какое место занимает слово в каждом из двух списков.</p>
    <details class="worked-example" id="formulas"><summary>Формулы Дельты Берроуза</summary>
    <p>Расстояние между текстами получается из стандартизированных частот.</p>
    ${distance}
    <p class="formula-note">Здесь и далее используем Дельту без деления на число выбранных слов <i>n</i>. При фиксированном наборе слов это меняет только масштаб, но не порядок расстояний.</p>
    <p>Каждая координата <i>z</i> — частота одного слова, приведённая к общему масштабу. Из относительной частоты <i>p</i> вычитаем среднюю по корпусу <i>μ</i> и делим на стандартное отклонение <i>σ</i> этого слова:</p>
    ${standard}
    <p>До финального суммирования расстояние рассчитывается отдельно для каждого слова. При вычитании среднее сокращается, и вклад слова <i>i</i> можно записать так:</p>
    ${parts}${total}
    <p class="formula-note">Формулы и разложение: <a href="https://arxiv.org/pdf/2604.19499#page=3">раздел 2</a> и <a href="https://arxiv.org/pdf/2604.19499#page=6">раздел 4 статьи</a>.</p></details>
  `:`
    <p>If a word occurs 15 times in one novel and 30 times in another, the length of each book matters. First we count occurrences per equal amount of text. Then we consider how much each word’s frequency usually varies from book to book.</p>
    <p>A gap of 15 occurrences per 100,000 words might be typical for one word and unusual for another. Burrows’s Delta takes this into account. We measure each gap in standard deviations and add up the absolute values.</p>
    ${deltaDemo(ru)}
    <p>We can look inside that sum to see which words contributed most. In the paper, we do this for several measures. Rank-Turbulence Delta, for example, compares the positions of words in two ranked lists.</p>
    <details class="worked-example" id="formulas"><summary>The formulas behind Burrows’s Delta</summary>
    <p>We calculate distance from the standardized frequencies of the two texts.</p>
    ${distance}
    <p class="formula-note">Throughout this explanation, we omit division by the number of selected words, <i>n</i>. For a fixed word set, this changes the scale but not the ordering of distances.</p>
    <p>Each coordinate <i>z</i> is a word frequency expressed on a common scale: subtract the corpus mean <i>μ</i> from the relative frequency <i>p</i>, then divide by that word’s standard deviation <i>σ</i>:</p>
    ${standard}
    <p>Before the final sum, the distance is calculated separately for each word. The mean cancels in the subtraction, so the contribution of word <i>i</i> can be written as:</p>
    ${parts}${total}
    <p class="formula-note">For the formulas and decomposition, see <a href="https://arxiv.org/pdf/2604.19499#page=3">Section 2</a> and <a href="https://arxiv.org/pdf/2604.19499#page=6">Section 4 of the paper</a>.</p></details>
  `}</section>`;
}

function studyFigure(lang,key,rel) {
  const ru=lang==='ru', r=research[key], c=r[lang], t=text[lang];
  const src=rel+'assets/'+r.image;
  const panels=key==='rank' ? [
    ['burrows',ru?'Берроуз':'Burrows',ru?'У Достоевского выделяется "давеча", у Толстого среди первых слов встречается "шопотом".':'Look for давеча (earlier today) on Dostoevsky’s side and шопотом (in a whisper) on Tolstoy’s.'],
    ['cosine',ru?'Косинусная':'Cosine',ru?'Теперь слева на первом месте "наконец", а справа самый длинный столбец у слова "испытывать".':'The longest bars are now наконец (finally) on the left and испытывать (to experience) on the right.'],
    ['jsd','Jensen–Shannon',ru?'Слева вверху снова "давеча" и "давешний". Сравните их положение на соседних панелях.':'The top left entries are again давеча and давешний. Compare their positions across measures.'],
    ['rank','Rank-Turbulence',ru?'Когда мы сравниваем позиции слов в списках, вперед выходят короткие частые слова, например "и" и "как".':'Comparing positions in ranked lists brings short, common words such as и (and) and как (how) to the top.'],
  ] : [
    ['signals',ru?'Слова вверху':'Top words',ru?'В верхней части графика найдите "чувствовать" и "увидать". Чем выше точка, тем меньше ее p-значение.':'Look for чувствовать (to feel) and увидать (to see) near the top. A higher point means a smaller p-value.'],
    ['threshold',ru?'Порог значимости':'Significance threshold',ru?'Пунктир отделяет значимые связи сверху от тех, для которых данных недостаточно. Цвет точек над линией показывает направление связи.':'The dashed line separates significant results above it from inconclusive ones below. Colour above the line shows the direction of association.'],
  ];
  return `<figure class="study-figure">
    <div class="choices" role="group" aria-label="${ru?'Увеличить часть графика':'Enlarge part of the figure'}">
      <button type="button" aria-pressed="true" data-view="all">${ru?'Весь график':'Full plot'}</button>
      ${panels.map(([view,label])=>`<button type="button" aria-pressed="false" data-view="${view}">${label}</button>`).join('')}
    </div>
    <a class="plot" data-view="all" href="${src}" aria-label="${t.fullSize}">
      <img src="${src}" alt="${esc(c.alt)}" width="${r.imageWidth}" height="${r.imageHeight}" loading="lazy">
    </a>
    <div aria-live="polite">${panels.map(([view,,caption])=>`<p hidden data-note="${view}">${caption}</p>`).join('')}</div>
    <figcaption>${esc(c.figureCaption)}<br>${link(src,t.fullSize)} · ${link(r.imageSource,t.source)}</figcaption>
  </figure>`;
}

function gwasBrief(lang,c) {
  return `<section id="brief"><h2>${c.briefTitle}</h2>${lang==='ru'?`
    <p>В предложениях "я чувствовал" и "она чувствует" формы глагола разные. Для анализа мы приводим их к одной форме, "чувствовать". Затем делим книги на фрагменты одинаковой длины и считаем, как часто встречается этот глагол в каждом фрагменте.</p>
    <p>Авторов мы уже знаем. Сравним фрагменты Толстого с остальными. Если частота глагола растет, меняется ли вероятность того, что отрывок принадлежит Толстому? Эту связь мы оцениваем отдельно для каждого слова.</p>
    <p>Идею мы взяли из полногеномного поиска ассоциаций (GWAS). Генетики проверяют связь каждого генетического варианта с признаком. Мы так же проверяем связь каждого слова с авторством. Когда проверок много, возрастает шанс заметить случайное совпадение.</p>
    ${correctionDemo(true)}
    <p>Мы повторили анализ со случайно перемешанными именами авторов. Для всех трех писателей в исходных данных нашлось больше значимых слов, чем можно было ожидать при случайной разметке.</p>
    <p class="formula-note">Подход и результаты описаны в <a href="https://arxiv.org/pdf/2606.09543#page=2">разделах 2–3 статьи</a>. Работа представлена на DH2026 и доступна как препринт.</p>
  `:`
    <p>Russian uses different forms of the same verb in "я чувствовал" (I felt) and "она чувствует" (she feels). We count both under the same dictionary form, чувствовать (to feel). We divide the books into equal chunks and count how often that verb appears in each chunk.</p>
    <p>We already know who wrote the books. We compare passages by Tolstoy with those by other writers. As the verb becomes more frequent, does a passage become more likely to be Tolstoy’s? We ask the same question about each word separately.</p>
    <p>We borrowed this idea from genome-wide association studies (GWAS). Geneticists test each genetic variant for a link to a trait. We test each word for a link to authorship. The more tests we run, the more likely we are to spot a pattern by chance.</p>
    ${correctionDemo(false)}
    <p>We ran the analysis again with randomly shuffled author labels. For all three writers, the original labels yielded more significant words than we would expect by chance.</p>
    <p class="formula-note">See <a href="https://arxiv.org/pdf/2606.09543#page=2">Sections 2–3 of the paper</a> for the method and results. The work was presented at DH2026 and is available as a preprint.</p>
  `}</section>`;
}

function researchPage(lang,key) {
  const r=research[key], c=r[lang], t=text[lang];
  const other=key==='rank'?'gwas':'rank';
  const sections=[['question',c.overviewTitle],['brief',c.briefTitle],['method',t.method],['figure',t.figure],['start',t.start],['citation',t.bib]];
  const contents=lang==='ru'?'В этом разборе':'In this guide';
  return document(lang,key,({rel,local})=>`
  <header class="study-top wrap" id="question">
    ${link(local(home(lang))+'#research',`← ${t.back}`,'back-link')}
    <h1>${c.headline}</h1>
    <p class="answer">${c.question}</p>
    <p class="byline"><span lang="en">${r.title}</span> · ${t.authors}<br>${key==='rank'?t.journal:t.preprint}</p>
    ${resourceLinks(r,t)}
  </header>
  <div class="article-body wrap">
    <aside class="article-toc">
      <span class="section-label">${contents}</span>
      <button type="button" class="toc-toggle" aria-expanded="false" aria-controls="sections">${contents}</button>
      <nav id="sections" aria-label="${contents}">
        ${sections.map(([id,label])=>link('#'+id,label)).join('')}
        ${link(local(route(lang,other)),research[other].title+' →','next-study')}
      </nav>
    </aside>
    <div class="article-content">
      ${key==='rank'?rankBrief(lang,c):gwasBrief(lang,c)}
      <section id="method"><h2>${t.method}</h2><ol class="method-steps">${c.steps.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol></section>
      <section id="figure"><h2>${t.figure}</h2><p>${c.figure}</p>${studyFigure(lang,key,rel)}${c.figureAfter || ''}
        ${c.limits?`<p>${c.limits}</p>`:''}</section>
      <section id="start"><h2>${t.start}</h2><p>${c.start}</p>${link(r.code,`${t.code} ↗`,'primary-link')}</section>
      <section class="citation" id="citation"><h2>${t.bib}</h2><p>${esc(r.formal)}. ${r.venue}</p><details><summary>BibTeX</summary><button class="copy-button" type="button" data-copy="citation-bib" data-copied="${t.copied}" data-failed="${lang==='ru'?'Выделите и скопируйте текст ниже':'Select and copy the text below'}">${t.copy}</button><pre id="citation-bib"><code>${esc(r.bib)}</code></pre><span class="copy-status" aria-live="polite"></span></details>${resourceLinks(r,t)}</section>
      <div class="related"><p class="meta">${t.next}</p><h3>${link(local(route(lang,other)),research[other][lang].headline+' →')}</h3>
        ${link(local(home(lang))+'#research',`← ${t.back}`,'back-link')}</div>
    </div>
  </div>`,
  {title:`${c.headline} | ${r.title} | ${t.name}`,description:c.question});
}

for (const lang of ['en','ru']) {
  for (const key of [null,'rank','gwas','cv']) {
    const path=route(lang,key), out=join(root,path,'index.html');
    await mkdir(dirname(out),{recursive:true});
    await writeFile(out,key==='cv'?cvPage(lang):key?researchPage(lang,key):mainPage(lang),'utf8');
    pages.push(path);
  }
}
await writeFile(join(root,'.nojekyll'),'');
await writeFile(join(root,'robots.txt'), `User-agent: *\nAllow: /\n${base?'Sitemap: '+base+'/sitemap.xml\n':''}`);
if(base) await writeFile(join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>`<url><loc>${esc(base+'/'+p)}</loc></url>`).join('')+'</urlset>');
await writeFile(join(root,'404.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found — Dmitry Pronin</title>${favicon(base+'/')}<body style="font:18px system-ui;max-width:40rem;margin:12vh auto;padding:24px"><h1>Page not found / Страница не найдена</h1><p><a href="${base||'/'}">Home / На главную</a></p></body></html>`);
console.log(`Built ${pages.length} bilingual pages. ${base?'Public URL: '+base:'No public URL configured; canonical URLs and sitemap are deferred.'}`);
