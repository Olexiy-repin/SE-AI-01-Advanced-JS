/*
 * Формат JSON
 *
 * - Метод JSON.stringify(value)
 * - Метод JSON.parse(value)
 * - Перетворення функцій
 */

//~ метод JSON.stringify()
// const user = {
//   firstName: 'Sophia',
//   lastName: 'Chapman',
//   age: 30,

//   getFullName() {
//     return `${this.firstName} ${this.lastName}`;
//   },
// };

// const userJSON = JSON.stringify(user);

// console.log(user);
// console.log(userJSON);

// const users = [
//   {
//     firstName: 'Sophia',
//     lastName: 'Chapman',
//     age: 30,
//   },
//   {
//     firstName: 'Mamie',
//     lastName: 'Fuller',
//     age: 20,
//   },
//   {
//     firstName: 'Eliza',
//     lastName: 'Mullins',
//     age: 35,
//   },
// ];

// console.log(users);

// const usersJSON = JSON.stringify(users);

// console.log(usersJSON);

//~ метод JSON.parse()
// const userData = '{"firstName":"Sophia","lastName":"Chapman","age":30}';

// const user = JSON.parse(userData);

// console.log(userData);
// console.log(user);

// console.log(user.firstName);

/*
 * Конструкція try...catch для обробки помилок
 */
// console.log('Start');

// try {
//   const userData = '{"firstName": "Oleksii", "lastName": "Repin",}';

//   const user = JSON.parse(userData);

//   console.log(user);
// } catch (err) {
//   console.log(err);
// }

// console.log('End');
