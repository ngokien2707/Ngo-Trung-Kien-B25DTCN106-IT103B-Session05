let n = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách"));
let arr = [];
for (let i = 0; i < n; i++) {
  let name = prompt("Tên cuốn sách");
  arr.push(name);
}
console.log(` Tổng số sách đã trả: ${n}`);
console.log(` Danh sách đã trả`);
for (let i = 0; i < n; i++) {
  console.log(`${i + 1} : ${arr[i]}`);
}
