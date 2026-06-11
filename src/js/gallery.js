// https://unsplash.com/documentation
import { createGalleryCardTemplate } from './render-functions';
import { getPhotosByQuery } from './unsplash-api';

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  galleryList: document.querySelector('.js-gallery'),
  preloader: document.querySelector('.js-loader'),
  loadMoreBtn: document.querySelector('.js-load-more-btn'),
};

let page = 1;
let searchedQuery;
let totalPages;

const onLoadMoreBtnClick = async event => {
  try {
    page++;

    const data = await getPhotosByQuery(searchedQuery, page);

    const galleryCardsTemplate = data.results.map(img => createGalleryCardTemplate(img)).join('');

    refs.galleryList.insertAdjacentHTML('beforeend', galleryCardsTemplate);

    if (page === totalPages) {
      refs.loadMoreBtn.classList.add('is-hidden');
      refs.loadMoreBtn.removeEventListener('click', onLoadMoreBtnClick);
    }
  } catch (err) {
    console.log(err);
  }
};

const onSearchFormSubmit = async event => {
  try {
    event.preventDefault();

    const { target: searcFormEl } = event;

    searchedQuery = searcFormEl.elements.user_query.value.trim();

    if (!searchedQuery) {
      alert('Поле для введення не має бути порожнім!');

      return;
    }

    refs.galleryList.innerHTML = '';
    refs.preloader.classList.add('is-active');
    page = 20;
    refs.loadMoreBtn.classList.add('is-hidden');
    refs.loadMoreBtn.removeEventListener('click', onLoadMoreBtnClick);

    const data = await getPhotosByQuery(searchedQuery, page);

    if (data.total === 0) {
      alert('Зображень не знайдено!');

      return;
    }

    totalPages = Math.ceil(data.total / 12);

    if (totalPages > 1) {
      refs.loadMoreBtn.classList.remove('is-hidden');
      refs.loadMoreBtn.addEventListener('click', onLoadMoreBtnClick);
    }

    const galleryCardsTemplate = data.results.map(img => createGalleryCardTemplate(img)).join('');

    refs.galleryList.innerHTML = galleryCardsTemplate;
  } catch (err) {
    console.log(err);
  } finally {
    refs.preloader.classList.remove('is-active');
  }
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
