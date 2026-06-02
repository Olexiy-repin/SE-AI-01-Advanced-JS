// https://unsplash.com/documentation

const refs = {
  searchForm: document.querySelector('.js-search-form'),
  galleryList: document.querySelector('.js-gallery'),
};

const createGalleryCardTemplate = imgData => {
  /*
    <li class="gallery-card">
      <img class="gallery-img" src="" alt="" />
    </li>
  */
  return `
    <li class="gallery-card">
      <img class="gallery-img" src="${imgData.urls.regular}" alt="${imgData.alt_description}" />
    </li>
 `;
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

  fetch(
    `https://api.unsplash.com/search/photos?query=${searchedQuery}&orientation=portrait&color=black_and_white&client_id=q1FZ3G3lUf_2UuiXCVry3Fo9yR8N-uicMlLcML8Lwj4`
  )
    .then(response => {
      if (!response.ok) {
        throw new Error(response.status);
      }

      return response.json();
    })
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
    });
};

refs.searchForm.addEventListener('submit', onSearchFormSubmit);
