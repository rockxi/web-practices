function likeCard(button) {
  const liked = button.classList.toggle('card__like-button_is-active');
  button.setAttribute('aria-pressed', String(liked));
}

function deleteCard(card) {
  card.remove();
}

function getTemplate(template) {
  return template.content.firstElementChild.cloneNode(true);
}

export function createCard(data, template, openImage) {
  const card = getTemplate(template);
  const image = card.querySelector('.card__image');
  const likeButton = card.querySelector('.card__like-button');
  const deleteButton = card.querySelector('.card__delete-button');
  const imageButton = card.querySelector('.card__open-button');

  card.querySelector('.card__title').textContent = data.name;
  image.alt = data.name;
  image.src = data.link;
  imageButton.addEventListener('click', () => openImage(data));
  likeButton.addEventListener('click', () => likeCard(likeButton));
  deleteButton.addEventListener('click', () => deleteCard(card));
  return card;
}
