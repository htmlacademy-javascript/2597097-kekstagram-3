const MIN_SCALE = 25;
const MAX_SCALE = 100;
const STEP_SCALE = 25;
const EFFECTS = {
  chrome: { name: 'grayscale', min: 0, max: 1, unit: '', decimals: 1 },
  sepia: { name: 'sepia', min: 0, max: 1, unit: '', decimals: 1 },
  marvin: { name: 'invert', min: 0, max: 100, unit: '%', decimals: 0 },
  phobos: { name: 'blur', min: 0, max: 3, unit: 'px', decimals: 1 },
  heat: { name: 'brightness', min: 1, max: 3, unit: '', decimals: 1 },
};
const MAX_LENGTH_COMMENT = 140;
const MAX_HASHTAGS = 5;
const MAX_LENGTH_HASHTAGS = 20;

const imgUploadInput = document.querySelector('.img-upload__input');
const imgUploadOverlay = document.querySelector('.img-upload__overlay');
const editFormCloseButton = imgUploadOverlay.querySelector('.img-upload__cancel');
const imgUploadPreview = imgUploadOverlay.querySelector('.img-upload__preview img');
const effectsPreviews = imgUploadOverlay.querySelectorAll('.effects__preview');
const scaleSmaller = imgUploadOverlay.querySelector('.scale__control--smaller');
const scaleBigger = imgUploadOverlay.querySelector('.scale__control--bigger');
const scaleValue = imgUploadOverlay.querySelector('.scale__control--value');
const effectLevelFieldset = imgUploadOverlay.querySelector('.img-upload__effect-level');
const effectLevelValue = imgUploadOverlay.querySelector('.effect-level__value');
const sliderElement = imgUploadOverlay.querySelector('.effect-level__slider');
const effectRadios = imgUploadOverlay.querySelectorAll('.effects__radio');
const imgUploadForm = document.querySelector('.img-upload__form'); //форма для валидации пристин
const commentField = imgUploadForm.querySelector('[name="description"]'); //поле ввода комментария
const hashtagsField = imgUploadForm.querySelector('[name="hashtags"]'); //поле ввода хештэгов
const submitButton = imgUploadForm.querySelector('.img-upload__submit'); //кнопка отправки
const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

let currentEffect = 'none';

//создаем валидатор
const pristine = new Pristine(imgUploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error'
});

//функция проверки длины комментария
const checkLengthComment = (value) => {
  if (value.length <= MAX_LENGTH_COMMENT) {
    return true;
  }
  return false;
};

//создаем правило валидации на длину комм-я (включая ноль - без комментария)
pristine.addValidator(
  commentField,
  checkLengthComment,
  'Комментарий не может быть длиннее 140 символов'
);

//функция проверки одного тэга на соответствие
const validateSingleHashtag = (tag) => {
  // Правило 1: должен начинаться с #
  if (!tag.startsWith('#')) {
    return false;
  }

  // Отрезаем решётку, чтобы проверить остальное
  const content = tag.slice(1);

  // Правило 2: не может быть просто "#" (без букв/цифр)
  if (content.length === 0) {
    return false;
  }

  // Правило 3: длина всего тега (включая #) не больше 20
  if (tag.length > MAX_LENGTH_HASHTAGS) {
    return false;
  }

  // Правило 4: только буквы и цифры после #
  // Регулярное выражение: ^ — начало строки, [A-Za-z0-9]+ — одна или больше букв/цифр, $ — конец строки
  const onlyLettersAndNumbers = /^[A-Za-z0-9а-яА-ЯёЁ]+$/u;
  if (!onlyLettersAndNumbers.test(content)) {
    return false;
  }

  return true;
};


//функция проверки всей строки поля для хэштегов
// 1. Проверка количества хэштегов
const validateHashtagsCount = (value) => {
  if (!value || value.trim() === '') {
    return true;
  }
  const tags = value.trim().split(/\s+/);
  return tags.length <= MAX_HASHTAGS;
};

// 2. Проверка формата каждого хэштега
const validateHashtagsFormat = (value) => {
  if (!value || value.trim() === '') {
    return true;
  }
  const tags = value.trim().split(/\s+/);

  for (const tag of tags) {
    if (!validateSingleHashtag(tag)) {
      return false;
    }
  }
  return true;
};

// 3. Проверка на дубликаты
const validateHashtagsDuplicates = (value) => {
  if (!value || value.trim() === '') {
    return true;
  }
  const tags = value.trim().split(/\s+/);
  const seenTags = new Set();

  for (const tag of tags) {
    const normalized = tag.toLowerCase();
    if (seenTags.has(normalized)) {
      return false;
    }
    seenTags.add(normalized);
  }
  return true;
};

//создаем правила валидации для хештэгов
pristine.addValidator(
  hashtagsField,
  validateHashtagsCount,
  'Можно не более 5 хэштегов'
);

pristine.addValidator(
  hashtagsField,
  validateHashtagsFormat,
  'Хэштег должен начинаться с #, содержать только буквы и цифры, длина не более 20 символов'
);

pristine.addValidator(
  hashtagsField,
  validateHashtagsDuplicates,
  'Хэштеги не должны повторяться (регистр не важен)'
);

// создаем слайдер
noUiSlider.create(sliderElement, {
  range: { min: 0, max: 100 },
  start: 100,
  step: 1,
  connect: 'lower',
});

//функция выбора эффекта и активация или деактивация слайдера
const setEffect = (effectName) => {
  currentEffect = effectName;

  if (effectName === 'none') {
    effectLevelFieldset.classList.add('hidden');
    imgUploadPreview.style.filter = '';
    return;
  }

  const { min, max, decimals } = EFFECTS[effectName];

  effectLevelFieldset.classList.remove('hidden');

  //обновляем свойства слайдера
  sliderElement.noUiSlider.updateOptions({
    range: { min, max },
    start: max,
    step: decimals === 0 ? 1 : 0.1, //если переменная 0, то нет десятичных(1), в остальных случаях 0,1.
  });
};

effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => setEffect(radio.value));
});

sliderElement.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return; // у оригинала фильтра нет
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(sliderElement.noUiSlider.get());

  imgUploadPreview.style.filter = `${effect.name}(${value.toFixed(effect.decimals)}${effect.unit})`;
  effectLevelValue.value = value;
});


let scale = 100; // масштаб по умолчанию

//функция изменения значения поля с масштабом и масштаб самой картинки на превью
const applyScale = () => {
  scaleValue.value = `${scale}%`;
  imgUploadPreview.style.transform = `scale(${scale / 100})`;
};

scaleSmaller.addEventListener('click', () => {
  if (scale > MIN_SCALE) {
    scale -= STEP_SCALE;
    applyScale();
  }
});

scaleBigger.addEventListener('click', () => {
  if (scale < MAX_SCALE) {
    scale += STEP_SCALE;
    applyScale();
  }
});

// закрытие формы по клавише Escape
const onEditFormKeydown = (evt) => {
  if (evt.key === 'Escape') {
    // Если открыто сообщение об ошибке — не закрываем форму
    if (document.querySelector('.error')) {
      return;
    }
    evt.preventDefault();
    onCloseEditForm();
  }
};

// закрытие формы по крестику
function onCloseEditForm() {
  imgUploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEditFormKeydown);
  imgUploadInput.value = '';
}

editFormCloseButton.addEventListener('click', onCloseEditForm);

//функця сброса всех эффектов
const resetEffects = () => {
  currentEffect = 'none';
  effectRadios.forEach((radio) => {
    radio.checked = radio.value === 'none';
  });
  imgUploadPreview.style.filter = '';
  effectLevelFieldset.classList.add('hidden');
  sliderElement.noUiSlider.reset(); // вернёт начальные опции, заданные при create
  hashtagsField.value = ''; //очищаем поля хэштег и комм-й
  commentField.value = '';
};

//функция открытия модального окна при загрузке файла
const openImgEditForm = () => {
  if (imgUploadPreview.src.startsWith('blob:')) {
    URL.revokeObjectURL(imgUploadPreview.src); // освобождаем ссылку на предыдущее фото
  }

  //берем временный адрес выбранного фото и подставляем в поле превью
  const file = imgUploadInput.files[0]; // выбранный файл
  const fileUrl = URL.createObjectURL(file); // временная ссылка на него
  imgUploadPreview.src = fileUrl; // подставили в большое превью

  //подставляем выбранное фото в превью эффектов
  effectsPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url('${fileUrl}')`;
  });

  resetEffects(); //сброс эффектов при каждом открытии

  scale = 100; //сброс масштаба до 100%
  applyScale();

  imgUploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEditFormKeydown);
};

imgUploadInput.addEventListener('change', openImgEditForm);

//функция показа сообщения об успешной загрузке файла
const showSuccessMessage = () => {
  // Клонируем содержимое шаблона
  const messageElement = successTemplate.content.querySelector('.success').cloneNode(true);
  document.body.append(messageElement);

  const closeButton = messageElement.querySelector('.success__button');

  // Функция закрытия: убирает блок и чистит слушатели
  const closeMessage = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onEscKeyDown);
  };

  // Закрытие по Esc
  function onEscKeyDown(evt) {
    if (evt.key === 'Escape') {
      closeMessage();
    }
  }

  // Закрытие по кнопке
  closeButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onEscKeyDown);

  // Закрытие по клику вне блока с сообщением
  messageElement.addEventListener('click', (evt) => {
    // Если клик был прямо по самому контейнеру (а не по кнопке/тексту внутри),
    // значит, кликнули «мимо» сообщения — закрываем.
    if (evt.target === messageElement) {
      closeMessage();
    }
  });
};

//функция показа сообщения об ошибке загрузки файла
const showErrorMessage = () => {
  // Клонируем именно .error из шаблона, а не весь content
  const messageElement = errorTemplate.content.querySelector('.error').cloneNode(true);

  document.body.append(messageElement);

  const closeButton = messageElement.querySelector('.error__button');

  const closeMessage = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onEscKeyDown);
  };

  closeButton.addEventListener('click', closeMessage);

  function onEscKeyDown(evt) {
    if (evt.key === 'Escape') {
      closeMessage();
    }
  }

  document.addEventListener('keydown', onEscKeyDown);

  messageElement.addEventListener('click', (evt) => {
    // Закрываем, если клик был по самому блоку (т.е. мимо окошка)
    if (evt.target === messageElement) {
      closeMessage();
    }
  });
};

//действия при нажатии кнопки "отправить"
imgUploadForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  //Валидация хэштегов и комментария
  if (!pristine.validate()) {
    return;
  }
  //блокировка кнопки
  submitButton.disabled = true;

  const formData = new FormData();
  formData.append('filename', imgUploadInput.files[0]);
  formData.append('hashtags', hashtagsField.value);
  formData.append('description', commentField.value);
  formData.append('scale', scale);
  formData.append('effect', currentEffect);

  try {
    const response = await fetch(imgUploadForm.action, {
      method: imgUploadForm.method,
      body: formData,
    });

    if (response.ok) {
      onCloseEditForm();
      resetEffects();
      showSuccessMessage();
    } else {
      showErrorMessage();
    }
  } catch (error) {
    showErrorMessage();
  } finally {
    submitButton.disabled = false;
  }
});

