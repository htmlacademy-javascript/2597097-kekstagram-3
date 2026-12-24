// ===== Генерация фотографий (generate-photo.js) =====
const PHOTO_DESCRIPTION = [
  'Уютный утренний кофе на подоконнике с видом на город.',
  'Собака радостно бежит по золотистому осеннему парку.',
  'Тёплый закат окрашивает спокойное море в розовые тона.',
  'Ребёнок с восторгом ловит первые снежинки.',
  'Старинная деревянная церковь среди заснеженных деревьев.',
  'Яркие цветы в плетёной корзине на деревенском столе.',
  'Городской мост в огнях вечерней подсветки.',
  'Кот уютно свернулся на мягком пледе у окна.',
  'Горная тропа ведёт сквозь туман к вершинам.',
  'Свежий хлеб и мёд на деревянном подносе.',
  'Дети строят замок из песка у кромки воды.',
  'Дождь рисует круги на поверхности городского пруда.',
  'Старый книжный магазин с полками до потолка.',
  'Велосипедист мчится по лесной тропинке в лучах солнца.',
  'Праздничный торт со свечами и радостные лица вокруг.',
  'Туман стелется над тихой речной долиной.',
  'Яркие граффити оживляют серую городскую стену.',
  'Чашка горячего чая и раскрытая книга у камина.',
  'Птица парит над бескрайним полем на рассвете.',
  'Рынок с корзинами свежих овощей и фруктов.',
  'Деревянная лодка покачивается у старого причала.',
  'Звёздное небо над пустынным горным плато.',
  'Улыбающаяся семья гуляет по цветущему саду.',
  'Кофейня с большими окнами и уютными столиками.',
  'Волны мягко разбиваются о скалы на закате.'
];

const USER_MESSAGE = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const USER_NAME = [
  'Александр',
  'Мария',
  'Дмитрий',
  'Екатерина',
  'Алексей',
  'Наталья',
  'Иван',
  'Ольга',
  'Артём',
  'Анна',
  'Сергей',
  'Юлия',
  'Николай',
  'Светлана',
  'Роман',
  'Евгения'
];

const MAX_VALUE = 25;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS = 0;
const MAX_COMMENTS = 30;
const FIRST_AVATAR = 1;
const LAST_AVATAR = 6;
const MIN_COMMENT_ID = 26;
const MAX_COMMENT_ID = 1000;

// ===== Рендер полного размера фото (full-size-renderer.js) =====
const COMMENTS_PORTION = 5;

// ===== Форма валидации (form-validation.js) =====
const MAX_LENGTH_COMMENT = 140;
const MAX_HASHTAGS = 5;
const MAX_LENGTH_HASHTAGS = 20;

// ===== Масштаб фото (scale-photo.js) =====
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const STEP_SCALE = 25;

// ===== Эффекты фото (effects-photo.js) =====
const MAX_RANGE = 100;
const MIN_RANGE = 0;
const STEP_EFFECT = 1;
const STEP_EFFECT_DECIMALS = 0.1;
const EFFECTS = {
  chrome: { name: 'grayscale', min: 0, max: 1, unit: '', decimals: 1 },
  sepia: { name: 'sepia', min: 0, max: 1, unit: '', decimals: 1 },
  marvin: { name: 'invert', min: 0, max: 100, unit: '%', decimals: 0 },
  phobos: { name: 'blur', min: 0, max: 3, unit: 'px', decimals: 1 },
  heat: { name: 'brightness', min: 1, max: 3, unit: '', decimals: 1 },
};

export {
  PHOTO_DESCRIPTION,
  USER_MESSAGE,
  USER_NAME,
  MAX_VALUE,
  MIN_LIKES,
  MAX_LIKES,
  MIN_COMMENTS,
  MAX_COMMENTS,
  FIRST_AVATAR,
  LAST_AVATAR,
  MIN_COMMENT_ID,
  MAX_COMMENT_ID,
  COMMENTS_PORTION,
  MAX_LENGTH_COMMENT,
  MAX_HASHTAGS,
  MAX_LENGTH_HASHTAGS,
  MIN_SCALE,
  MAX_SCALE,
  STEP_SCALE,
  MAX_RANGE,
  MIN_RANGE,
  STEP_EFFECT,
  STEP_EFFECT_DECIMALS,
  EFFECTS
};
