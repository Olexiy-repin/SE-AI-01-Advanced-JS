export const createGalleryCardTemplate = imgData => {
  return `
    <li class="gallery-card">
      <img class="gallery-img" src="${imgData.urls.regular}" alt="${imgData.alt_description}" />
    </li>
 `;
};
