/*
 * Використовуємо бібліотеку https://axios-http.com/
 */
import axios from 'axios';

const getAllPosts = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');

  return response.data;
};

const logPosts = async () => {
  try {
    const posts = await getAllPosts();

    console.log(posts);
  } catch (err) {
    if (err.status === 404) {
      alert('Постів не знайдено!');
    }
  }
};

logPosts();
