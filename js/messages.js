// функция показа сообщения (успех или ошибка) — на основе шаблона
const showMessage = (template, selector) => {
  // Клонируем нужный блок из шаблона
  const messageOverlay = template.content.querySelector(selector).cloneNode(true);
  document.body.append(messageOverlay);

  const closeButton = messageOverlay.querySelector('[class$="__button"]');

  // Функция закрытия: убирает блок и удаляет слушателя
  const closeMessage = () => {
    messageOverlay.remove();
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

  // Закрытие по клику вне блока с сообщением
  messageOverlay.addEventListener('click', (evt) => {
    // Если клик был прямо по контейнеру (не по кнопке/тексту) — закрываем
    if (evt.target === messageOverlay) {
      closeMessage();
    }
  });

  document.addEventListener('keydown', onEscKeyDown);
};

export {showMessage};
