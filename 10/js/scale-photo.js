import {MIN_SCALE, MAX_SCALE, STEP_SCALE} from './data.js';

const imgUploadPreview = document.querySelector('.img-upload__preview img');
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');

let scale = MAX_SCALE; // масштаб по умолчанию

//функция изменения значения поля с масштабом и масштаб самой картинки на превью
const applyScale = () => {
  scaleValue.value = `${scale}%`;
  imgUploadPreview.style.transform = `scale(${scale / MAX_SCALE})`;
};

const changeScale = (delta) => {
  const newScale = scale + delta * STEP_SCALE;
  if (newScale < MIN_SCALE || newScale > MAX_SCALE) {
    return;
  }
  scale = newScale;
  applyScale();
};

scaleSmaller.addEventListener('click', () => changeScale(-1));
scaleBigger.addEventListener('click', () => changeScale(1));

//сброс масштаба при новом открытии формы
const resetScale = () => {
  scale = MAX_SCALE;
  applyScale();
};

//чтение текущего масштаба для отправки на сервер
const getScale = () => scale;

export { resetScale, getScale };
