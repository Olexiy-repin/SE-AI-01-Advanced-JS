// https://jsonplaceholder.typicode.com/
import { getPosts } from './jsonplaceholder-api';
import { createPostCardTemplate } from './render-functions';

const refs = {
  galleryList: document.querySelector('.js-posts'),
  loadMoreBtn: document.querySelector('.js-load-more'),
};

let page = 1;

const onLoadMoreBtnClick = async event => {
  try {
    page++;

    const data = await getPosts(page);

    if (data.length === 0) {
      refs.loadMoreBtn.classList.add('is-hidden');
      refs.loadMoreBtn.removeEventListener('click', onLoadMoreBtnClick);

      return;
    }

    const postsTemplate = data.map(post => createPostCardTemplate(post)).join('');

    refs.galleryList.insertAdjacentHTML('beforeend', postsTemplate);
  } catch (err) {
    console.log(err);
  }
};

const initPostsGallery = async () => {
  try {
    const data = await getPosts(page);

    const postsTemplate = data.map(post => createPostCardTemplate(post)).join('');

    refs.galleryList.innerHTML = postsTemplate;

    refs.loadMoreBtn.classList.remove('is-hidden');
    refs.loadMoreBtn.addEventListener('click', onLoadMoreBtnClick);
  } catch (err) {
    console.log(err);
  }
};

initPostsGallery();
