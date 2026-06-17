let str = 'ababab';
let str1 = str.split('');
for (let i = 0; i < str1.length; i++) {
  [str1[i], str1[i + 1]] = [str1[i + 1], str1[i]];
}
console.log(str1);
