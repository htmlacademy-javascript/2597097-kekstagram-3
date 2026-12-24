import {MAX_RANGE, MIN_RANGE, STEP_EFFECT, STEP_EFFECT_DECIMALS, EFFECTS} from './data.js';

const imgUploadOverlay = document.querySelector('.img-upload__overlay');
const imgUploadPreview = imgUploadOverlay.querySelector('.img-upload__preview img');
const effectLevelFieldset = imgUploadOverlay.querySelector('.img-upload__effect-level');
const effectLevelValue = imgUploadOverlay.querySelector('.effect-level__value');
const sliderElement = imgUploadOverlay.querySelector('.effect-level__slider');
const effectRadios = imgUploadOverlay.querySelectorAll('.effects__radio');

let currentEffect = 'none';

// создаем слайдер
noUiSlider.create(sliderElement, {
  range: { min: MIN_RANGE, max: MAX_RANGE },
  start: MAX_RANGE,
  step: STEP_EFFECT,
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
    step: decimals === 0 ? STEP_EFFECT : STEP_EFFECT_DECIMALS, //если переменная 0, то нет десятичных(1), в остальных случаях 0,1.
  });
};

// Обработчики: радиокнопки
effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => setEffect(radio.value));
});

// Обработчик: слайдер
sliderElement.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return; // у оригинала фильтра нет
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(sliderElement.noUiSlider.get());

  imgUploadPreview.style.filter = `${effect.name}(${value.toFixed(effect.decimals)}${effect.unit})`;
  effectLevelValue.value = value;
});

//функця сброса всех эффектов
const resetEffects = () => {
  currentEffect = 'none';
  imgUploadPreview.style.filter = '';
  effectLevelFieldset.classList.add('hidden');
  sliderElement.noUiSlider.reset(); // вернёт начальные опции, заданные при create
};

// Чтение текущего эффекта для отправки на сервер
const getCurrentEffect = () => currentEffect;

export { resetEffects, getCurrentEffect };
