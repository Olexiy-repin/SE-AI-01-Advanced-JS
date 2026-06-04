// https://unsplash.com/documentation
import { createGalleryCardTemplate } from './render-functions';
import { fetchPhotosByQuery } from './unsplash-api';

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  galleryList: document.querySelector('.js-gallery'),
  preloader: document.querySelector('.js-loader'),
};

const onSearchFormSubmit = event => {
  event.preventDefault();

  const { target: searcFormEl } = event;

  const searchedQuery = searcFormEl.elements.user_query.value.trim();

  if (!searchedQuery) {
    alert('Поле для введення не має бути порожнім!');

    return;
  }

  refs.galleryList.innerHTML = '';
  refs.preloader.classList.add('is-active');

  fetchPhotosByQuery(searchedQuery)
    .then(data => {
      if (data.total === 0) {
        alert('Зображень не знайдено!');

        return;
      }

      const galleryCardsTemplate = data.results.map(img => createGalleryCardTemplate(img)).join('');

      refs.galleryList.innerHTML = galleryCardsTemplate;
    })
    .catch(err => {
      console.log(err);
    })
    .finally(() => {
      refs.preloader.classList.remove('is-active');
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
