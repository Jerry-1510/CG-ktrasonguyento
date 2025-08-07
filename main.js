function isPrime(number) {
  if (number < 2) return false;
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) return false;
  }
  return true;
}

let input = prompt("Nhập một số:");
let number = parseInt(input);

if (isNaN(number)) {
  alert("Giá trị nhập không hợp lệ.");
} else {
  if (isPrime(number)) {
    alert(number + " là số nguyên tố.");
  } else {
    alert(number + " không phải là số nguyên tố.");
  }
}
