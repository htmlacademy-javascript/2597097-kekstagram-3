const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentsShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentsTotalCount = bigPicture.querySelector('.social__comment-total-count');
const pictureCloseButton = document.querySelector('.big-picture__cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentsCountBlock = bigPicture.querySelector('.social__comment-count'); // переменная для скрытия счетчика комм-ев и кнопки загрузкт комм-ев

const COMMENTS_PORTION = 5;

let shownCommentsCount = 0;
let currentComments = [];

//функция порционного показа комменатриев
const renderNextComments = (comments) => {
  const portion = comments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PORTION);

  portion.forEach((comment) => {
    const commentElement = commentTemplate.cloneNode(true);
    const socialPicture = commentElement.querySelector('.social__picture');
    socialPicture.src = comment.avatar;
    socialPicture.alt = comment.name;
    commentElement.querySelector('.social__text').textContent = comment.message;
    commentsList.append(commentElement);
  });

  shownCommentsCount += portion.length;
  commentsShownCount.textContent = shownCommentsCount;

  // если показаны все комментарии, то кнопку загрузки комм-ев скрыть
  if (shownCommentsCount >= comments.length) {
    commentsLoader.classList.add('hidden');
  }
};

// функция открытия полноразмерного фото
const openBigPicture = ({ url, likes, description, comments }) => {
  bigPictureImg.src = url;
  likesCount.textContent = likes;
  socialCaption.textContent = description;
  commentsTotalCount.textContent = comments.length;

  commentsList.innerHTML = ''; //удаляем весь список комментариев
  shownCommentsCount = 0; //обнуляем счетчик комментариев(чтоб значение счетчика не сохранилось при открытии след.фото)
  currentComments = comments;
  renderNextComments(comments);

  //скрываем счетчик комментариев и кнопку загрузки
  commentsCountBlock.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  // условия повяления кнопки загрузки комментариев(если длина массива с коментариями меньше
  // порции комм-ев(5), то кнопка загрузки скрыть(не нужна))
  // if (comments.length <= COMMENTS_PORTION) {
  //   commentsLoader.classList.add('hidden');
  // } else {
  //   commentsLoader.classList.remove('hidden');
  // }

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

// закрытие полноразмерного фото по крестику
const onCloseBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

pictureCloseButton.addEventListener('click', onCloseBigPicture);

// закрытие по клавише Escape
const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    onCloseBigPicture();
  }
};

document.addEventListener('keydown', onDocumentKeydown);

//обработчик клика кнопки загрузки комментариев
commentsLoader.addEventListener('click', () => {
  renderNextComments(currentComments);
});

export { openBigPicture };
