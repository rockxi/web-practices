import defaultAvatar from '../images/avatar.jpg';
import { initialCards } from './cards.js';
import { createCard } from './components/card.js';
import { openModalWindow, closeModalWindow, enableModals } from './components/modal.js';
import { clearValidation, enableValidation } from './components/validation.js';

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
  inactiveButtonClass: 'popup__button_disabled',
  errorSuffix: '-error',
};
const profile = document.querySelector('.profile');
const profileTitle = profile.querySelector('.profile__title');
const profileDescription = profile.querySelector('.profile__description');
const avatarButton = profile.querySelector('.profile__image');
const editButton = profile.querySelector('.profile__edit-button');
const addButton = profile.querySelector('.profile__add-button');
const places = document.querySelector('.places__list');
const cardTemplate = document.querySelector('#card-template');

const editPopup = document.querySelector('.popup_type_edit');
const avatarPopup = document.querySelector('.popup_type_avatar');
const cardPopup = document.querySelector('.popup_type_new-card');
const imagePopup = document.querySelector('.popup_type_image');
const image = imagePopup.querySelector('.popup__image');
const caption = imagePopup.querySelector('.popup__caption');
const editForm = editPopup.querySelector('form');
const avatarForm = avatarPopup.querySelector('form');
const cardForm = cardPopup.querySelector('form');

function showImage({ link, name }) {
  image.src = link;
  image.alt = name;
  caption.textContent = name;
  openModalWindow(imagePopup);
}

function renderCard(data) {
  return createCard(data, cardTemplate, showImage);
}

function renderAvatar(link) {
  avatarButton.style.backgroundImage = `url(${JSON.stringify(link)})`;
}

function bindForm(button, popup, form, submit, prepare = () => form.reset()) {
  button.addEventListener('click', () => {
    prepare();
    clearValidation(form, validationSettings);
    openModalWindow(popup);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.querySelector(validationSettings.submitButtonSelector).disabled || !form.checkValidity()) return;
    submit(Object.fromEntries(new FormData(form)));
    form.reset();
    closeModalWindow(popup);
  });
}

enableModals(document.querySelectorAll('.popup'));
enableValidation(validationSettings);
bindForm(editButton, editPopup, editForm, ({ name, about }) => {
  profileTitle.textContent = name;
  profileDescription.textContent = about;
}, () => {
  editForm.elements.namedItem('name').value = profileTitle.textContent;
  editForm.elements.namedItem('about').value = profileDescription.textContent;
});
bindForm(avatarButton, avatarPopup, avatarForm, ({ avatar }) => renderAvatar(avatar));
bindForm(addButton, cardPopup, cardForm, (data) => places.prepend(renderCard(data)));
renderAvatar(defaultAvatar);
initialCards.forEach((card) => places.append(renderCard(card)));
