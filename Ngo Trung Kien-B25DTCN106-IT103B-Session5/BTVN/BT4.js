let booksId = [];
let booksName = [];
let bookStatus = [];
let id;
let name;
let quantity;
let n;
do {
  n = Number(prompt("Nhập số sách cần kiểm tra"));
} while (n <= 0);
console.log(` Danh sách cần xem xét bổ sung : ${n}`);

for (let i = 0; i < n; i++) {
  while (true) {
    id = prompt("Nhập id sách");
    name = prompt("Nhập tên sách");
    quantity = Number(prompt("Nhập số lượng sách"));
    if (id && name && !isNaN(quantity)) {
      break;
    } else {
      alert("Vui lòng nhập lại không được bỏ trống");
    }
  }
  booksId.push(id);
  booksName.push(name);
  bookStatus.push(quantity);
  console.log(
    ` ${i + 1}. Mã: ${booksId[i]} - Tên: ${booksName[i]} - Còn: ${bookStatus[i]} `,
  );
}
let count = 0;
for (let i = 0; i < n; i++) {
  if (bookStatus[i] <= 5 && bookStatus[i] != 0) {
    count++;
  }
}
console.log(` Số sách có tồn kho <= 5 bản: ${count}`);
count = 0;
for (let i = 0; i < n; i++) {
  if (bookStatus[i] == 0) {
    count++;
  }
}
console.log(` Các mã sách đã hết hàng (0 bản): ${count}`);
