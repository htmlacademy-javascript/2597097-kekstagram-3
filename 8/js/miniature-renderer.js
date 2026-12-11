import { openBigPicture } from './full-size-renderer.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');


const renderPictures = (photos) => {
  const templateFragment = document.createDocumentFragment();
  photos.forEach(({ url, description, comments, likes }) => {
    const picture = pictureTemplate.cloneNode(true);
    picture.addEventListener('click', () => {
      openBigPicture({ url, description, comments, likes });
    });
    const pictureImg = picture.querySelector('.picture__img');
    pictureImg.src = url;
    pictureImg.alt = description;
    picture.querySelector('.picture__comments').textContent = comments.length;
    picture.querySelector('.picture__likes').textContent = likes;

    templateFragment.append(picture);
  });

  picturesContainer.append(templateFragment);
};

export { renderPictures };
