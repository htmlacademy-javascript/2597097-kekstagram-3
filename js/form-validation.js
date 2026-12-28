import { resetScale } from './scale-photo.js';
import { resetEffects } from './effects-photo.js';
import { MAX_LENGTH_COMMENT, MAX_HASHTAGS, MAX_LENGTH_HASHTAGS } from './data.js';
import { showMessage } from './messages.js';

const imgUploadInput = document.querySelector('.img-upload__input');
const imgUploadOverlay = document.querySelector('.img-upload__overlay');
const imgUploadPreview = imgUploadOverlay.querySelector('.img-upload__preview img');
const editFormCloseButton = imgUploadOverlay.querySelector('.img-upload__cancel');
const effectsPreviews = imgUploadOverlay.querySelectorAll('.effects__preview');
const imgUploadForm = document.querySelector('.img-upload__form'); //форма для валидации пристин
const commentField = imgUploadForm.querySelector('[name="description"]'); //поле ввода комментария
const hashtagsField = imgUploadForm.querySelector('[name="hashtags"]'); //поле ввода хештэгов
const submitButton = imgUploadForm.querySelector('.img-upload__submit'); //кнопка отправки
const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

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
const checkLengthComment = (value) => value.length <= MAX_LENGTH_COMMENT;


//создаем правило валидации на длину комм-я (включая ноль - без комментария)
pristine.addValidator(
  commentField,
  checkLengthComment,
  `Комментарий не может быть длиннее ${MAX_LENGTH_COMMENT} символов`
);


//функция проверки одного тэга на соответствие
const validateSingleHashtag = (tag) => {

  // Отрезаем решётку, чтобы проверить остальное
  const content = tag.slice(1);
  // Правило: должен начинаться с #, не может быть просто "#" (без букв/цифр), длина всего тега (включая #) не больше 20, только буквы и цифры после #
  return tag.startsWith('#') && content.length > 0 && tag.length <= MAX_LENGTH_HASHTAGS && /^[A-Za-z0-9а-яА-ЯёЁ]+$/u.test(content);
};

//функции проверки всей строки поля для хэштегов
const getTags = (value) => value.trim().split(/\s+/).filter((tag) => tag.length > 0);

const getHashtagError = (value) => {
  const tags = getTags(value);

  //проверка на количество хештэгов
  if (tags.length > MAX_HASHTAGS) {
    return `Не больше ${MAX_HASHTAGS} хэштегов`;
  }

  //проверка формата каждого хештэга
  if (tags.some((tag) => !validateSingleHashtag(tag))) {
    return `Хэштег должен начинаться с #, содержать только буквы и цифры, быть не длиннее ${MAX_LENGTH_HASHTAGS} символов`;
  }

  //проверка дубликатов хештэгов
  const lowerCased = tags.map((tag) => tag.toLowerCase());
  if (new Set(lowerCased).size !== lowerCased.length) {
    return 'Один и тот же хэштег нельзя добавлять дважды';
  }
  return '';
};

// если ошибок нет, то '' - значит валидно
const validateHashtags = (value) => getHashtagError(value) === '';

pristine.addValidator(hashtagsField, validateHashtags, getHashtagError);


// закрытие формы по клавише Escape
const onEditFormKeydown = (evt) => {
  if (evt.key === 'Escape') {
    // Если открыто сообщение об ошибке и фокус в текстовом поле — не закрываем форму
    if (document.querySelector('.error') || evt.target === hashtagsField || evt.target === commentField) {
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
  imgUploadForm.reset();
  pristine.reset();
}

editFormCloseButton.addEventListener('click', onCloseEditForm);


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
  resetScale(); //сброс масштаба до 100%

  imgUploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEditFormKeydown);
};

imgUploadInput.addEventListener('change', openImgEditForm);


//показ сообщений об успешной/неуспешной загрузке файла
const showSuccessMessage = () => showMessage(successTemplate, '.success');
const showErrorMessage = () => showMessage(errorTemplate, '.error');


//действия при нажатии кнопки "отправить"
imgUploadForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  //Валидация хэштегов и комментария
  if (!pristine.validate()) {
    return;
  }
  //блокировка кнопки
  submitButton.disabled = true;

  const formData = new FormData(imgUploadForm);

  try {
    const response = await fetch(imgUploadForm.action, {
      method: imgUploadForm.method,
      body: formData,
    });

    if (response.ok) {
      onCloseEditForm();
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

