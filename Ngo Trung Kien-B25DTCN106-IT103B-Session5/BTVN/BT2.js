let n = Number(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn"));
let arr = [];
for (let i = 0; i < n; i++) {
  let name = prompt("Tên cuốn sách");
  arr.push(name);
}
console.log(` Tổng số sách bị trả muộn: ${n}`);
console.log(` Danh sách bị trả muộn:`);
let count = 0;
for (let i = 0; i < n; i++) {
  if (name[i].lenght > 20) {
    count++;
  }
  console.log(`${i + 1} : ${arr[i]}`);
}
console.log(` Số lượng sách có tên dài hơn 20 ký tự: ${count}`);
