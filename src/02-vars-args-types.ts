/*
 * Типи для змінних та аргументів
 *
 * Any
 * Unknown
 * Tuple
 * Union Type
 * Literal Type
 * Enum
 * Intersection Type
 */

//* Any
// let someValue: any = 199;

// someValue = '299';

// someValue = [];

//* Unknown
// let firstName: unknown = 'Oleksii';

// if (typeof firstName === 'string') {
//   firstName.indexOf('O');
// }

// let numbers: unknown = [132, 343, 22, 2];

// if (Array.isArray(numbers)) {
//   numbers.map(() => {});
// }

//* Tuple
//TODO: Типізуй масив userCoordinates за допомогою кортежів.
// const userCoordinates: [number, number] = [10, 20];

/*
TODO: Типізуй функцію isTheSamePoint(firstPoint, secondPoint), яка перевіряє дві точки на їхнє однакове розташування.
*/
// type Point = [number, number, number];

// const isTheSamePoint = (firstPoint: Point, secondPoint: Point) => {
//   return JSON.stringify(firstPoint) === JSON.stringify(secondPoint);
// };

// console.log(isTheSamePoint([1, 3, 4], [1, 3, 4]));
// console.log(isTheSamePoint([1, 3, 4], [0, 8, 4]));

//* Union Type
// let numOrStr: string | number | boolean | number[] = '100';

// numOrStr = 199;

// numOrStr = true;

/*
TODO: Типізуй функцію getIndex(str, char), яка повертає індекс входження символу в рядок або null,
TODO: якщо такого символу немає.
*/
// function getIndex(str: string, char: string) {
//   const indexOfStr = str.indexOf(char);

//   return indexOfStr === -1 ? null : indexOfStr;
// }

// const result1: number | null = getIndex('test', 't');
// const result2: number | null = getIndex('test', 'p');

// console.log(result1);
// console.log(result2);

//* Literal Type
/*
TODO: Опишіть літеральний тип для змінної orderStatus, яка може містити тільки такі значення:
TODO: 'Created', 'Paid', 'Shipped', 'Delivered';
*/
// type OrderStatus = 'Created' | 'Paid' | 'Shipped' | 'Delivered';

// let orderStatus: OrderStatus = 'Created';

// orderStatus = 'Paid';

//* Enum
/*
TODO: Реалізуй enum ModalStatus із двома значеннями: Opened та Closed
TODO:
TODO: Типізуй функцію buildModal(text, status). Вона повертає об'єкт, що описує модальне вікно.
TODO: Параметри функції:
TODO: - text (текст, який має бути всередині вікна після ініціалізації);
TODO: - status (статус, з яким потрібно створити об'єкт вікна).
TODO:
TODO: Функція повертає об'єкт із двома полями: text (тут зберігається переданий текст) та status (тут зберігається переданий статус)
*/
// enum ModalStatus {
//   Closed = 'closed',
//   Opened = 'opened',
// }

// console.log(ModalStatus);

// const buildModal = (text: string, status: ModalStatus) => {
//   return {
//     text,
//     status,
//   };
// };

// const modalInstance = buildModal('My amazing modal', ModalStatus.Closed);

// console.log(modalInstance);

//* Intersection Type
/*
TODO: Реалізуй тип Admin, який є перетином типів AdminPermission та User.
TODO: Типізуй функцію addAdmin(user), яка приймає значення з типом User і повертає значення з типом Admin.
TODO: Як значення властивості permission повинно бути значення Permission.Read.
*/
enum Permission {
  Read = 'read',
  Write = 'write',
  Delete = 'delete',
}

type AdminPermission = { permission: Permission };

type User = { login: string };

type Admin = User & AdminPermission;

function addAdmin(user: User) {
  const newAdmin = {
    ...user,
    permission: Permission.Read,
  };

  return newAdmin;
}

const admin: Admin = addAdmin({ login: 'login1' });

console.log(admin);
