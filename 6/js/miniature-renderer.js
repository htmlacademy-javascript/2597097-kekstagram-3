import { getPhoto } from './generate-photo.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');
const templateFragment = document.createDocumentFragment();


getPhoto.forEach(({ url, description, comments, likes }) => {
  const picture = pictureTemplate.cloneNode(true);
  picture.querySelector('.picture__img').src = url;
  picture.querySelector('.picture__img').alt = description;
  picture.querySelector('.picture__comments').textContent = comments.length;
  picture.querySelector('.picture__likes').textContent = likes;

  templateFragment.append(picture);
});

picturesContainer.append(templateFragment);

export {picturesContainer};
