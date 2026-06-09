/*
 * Синтаксис async/await
 * try...catch
 */

// const fn = async () => {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve('Done!');
//     }, 2000);
//   });

//   console.log(promise);

//   const result = await promise;

//   console.log(result);
// };

// fn();

//TODO: Запит за постами і обробка відповіді через async/await
// const fetchPosts = async () => {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts');

//   if (!response.ok) {
//     throw new Error(response.status);
//   }

//   return response.json();
// };

// const logPosts = async () => {
//   try {
//     const data = await fetchPosts();

//     console.log(data);
//   } catch (err) {
//     console.log(err);
//   }
// };

// logPosts();

//TODO: Запит за постами і обробка відповіді через async/await та then()/catch()
// const fetchPosts = async () => {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts');

//   if (!response.ok) {
//     throw new Error(response.status);
//   }

//   return response.json();
// };

// fetchPosts()
//   .then(data => {
//     console.log(data);
//   })
//   .catch(err => {
//     console.log(err);
//   });
