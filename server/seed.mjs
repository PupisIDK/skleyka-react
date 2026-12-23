const categories = ['Кадры и ритм', 'Звук', 'Цветокоррекция', 'Моушн-дизайн'];
const programs = ['CapCut', 'DaVinci Resolve', 'Adobe After Effects'];
const devices = ['Телефон', 'Компьютер'];
const levels = ['С нуля', 'С опытом'];
const mobile = {
  program: programs[0],
  device: devices[0],
  level: levels[0],
  author: 'CapCut',
  url: 'https://www.capcut.com/',
};
const resolve = {
  program: programs[1],
  device: devices[1],
  level: levels[1],
  author: 'Blackmagic Design',
  url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
};
const effects = {
  program: programs[2],
  device: devices[1],
  level: levels[0],
  author: 'Adobe',
  url: 'https://helpx.adobe.com/after-effects/tutorials.html',
};

// Начальный список курсов: название, цена, длительность и программа занятий.
export const initialCourses = [
  {
    ...mobile,
    id: 'capcut-interview',
    title: 'Монтаж интервью в CapCut',
    category: categories[0],
    extraCategory: categories[1],
    cover: 'phoneShoot',
    photoAlt: 'Телефон на штативе снимает человека в студии.',
    hours: 6,
    price: 0,
    description: 'Минутное интервью с чистым звуком и титрами',
    topics: 'Отбор реплик, перебивки, монтажные паузы',
    modules: ['Отбор реплик и перебивок', 'Работа с голосом и музыкой', 'Титры и экспорт'],
    practice:
      'Выберите реплики героя, прикройте паузу кадром рук за работой и приглушите музыку под голосом. Добавьте титры и экспортируйте минутный ролик.',
  },
  {
    ...mobile,
    id: 'interview-sound',
    title: 'Чистый звук для интервью',
    category: categories[1],
    cover: 'interview',
    photoAlt: 'Запись интервью с микрофоном на выставке.',
    hours: 3,
    price: 1200,
    description: 'Речь и музыка без перепадов громкости',
    topics: 'Фоновый шум, громкость голоса, уровень музыки',
    modules: ['Как убрать шум в записи', 'Выравнивание громкости реплик', 'Голос и фоновая музыка'],
    practice:
      'Очистите запись интервью от гула кафе. Отрегулируйте уровень музыкальной дорожки так, чтобы каждое слово собеседника было слышно.',
  },
  {
    ...resolve,
    id: 'two-cameras',
    title: 'Цвет двух камер',
    category: categories[2],
    cover: 'gradingDesk',
    photoAlt: 'Два монитора на рабочем месте колориста.',
    hours: 5,
    price: 2200,
    description: 'Сцена с двух камер с одинаковым оттенком кожи',
    topics: 'Баланс белого, экспозиция, сопоставление планов',
    modules: ['Экспозиция и баланс белого', 'Оттенки кожи', 'Сопоставление соседних кадров'],
    practice:
      'Согласуйте яркость и оттенки лица на общем и крупном планах, чтобы смена камеры была незаметна.',
  },
  {
    ...resolve,
    id: 'color-look',
    title: 'Цветовой стиль сцены',
    category: categories[2],
    cover: 'colorWheels',
    photoAlt: 'Цветовые круги для настройки оттенков на экране.',
    hours: 2,
    price: 0,
    description: 'Сцена в тёплой палитре с готовым цветовым эффектом',
    topics: 'Контраст, насыщенность, готовые LUT',
    modules: ['Базовая коррекция', 'Применение LUT', 'Проверка экспорта'],
    practice:
      'Примените готовый цветовой эффект к сцене из мастерской и подберите его интенсивность.',
  },
  {
    ...effects,
    id: 'moving-titles',
    title: 'Титры в движении',
    category: categories[3],
    cover: 'lowerThird',
    photoAlt: 'Кадр с автором видео и двухстрочной подписью.',
    hours: 8,
    price: 1800,
    description: 'Анимированная подпись с именем и должностью героя',
    topics: 'Ключевые кадры, движение, задержка текста',
    modules: ['Слои текста', 'Ключевые кадры и плавность', 'Экспорт с прозрачностью'],
    practice:
      'Задайте движение каждой строки вручную. Сделайте так, чтобы должность появлялась чуть позже имени.',
  },
  {
    ...effects,
    id: 'title-template',
    title: 'Титр из шаблона',
    category: categories[3],
    cover: 'openingTitle',
    photoAlt: 'Киноафиша с примером заглавного титра «После сеанса».',
    hours: 2,
    price: 0,
    description: 'Готовая заставка с вашим текстом и цветом',
    topics: 'Шаблоны, текстовые слои, замена цвета',
    modules: ['Выбор шаблона', 'Замена текста и цвета', 'Экспорт заставки'],
    practice: 'Замените надпись в готовом шаблоне и подберите цвет заставки под свой ролик.',
  },
];
