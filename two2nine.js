var arr = [10, 20, 30, 25, 40, 50, 60];

// 3. Add a number to the end of the array.
// arr.push(70);

// 4. Remove the first number from the array.
// arr.shift();

// 5. Insert a number at a specific index.
// arr.splice(2, 0, 35);

// 6. Replace all occurrences of a number with another number.
var num = 20,
  rep = 25;
for (var x = 0; x < arr.length; x++) {
  if (arr[x] == num) arr[x] = rep;
}
console.log("replaced : ", arr);

// 7. Sort the array in ascending order(without using sort())
for (var x = 0; x < arr.length; x++) {
  for (var y = x + 1; y < arr.length; y++) {
    if (arr[x] > arr[y]) {
      var temp = arr[x];
      arr[x] = arr[y];
      arr[y] = temp;
    }
  }
}
console.log("sort asc : ", arr);

// 8. Reverse the array.(without using reverse())
var i = 0,
  j = arr.length;

while (i <= j) {
  var temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
  i++;
  j--;
}
console.log("reverse : ", arr);

// 9. Find the index of a specific number.
var num = 30;
for (var x = 0; x < arr.length; x++) {
  if (arr[x] == num) {
    console.log(`index of ${num} is ${x}`);
    return;
  }
}

// console.log(arr);
