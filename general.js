/*
// Reverse String
const st = 'HELLO';
let rev = '';
for (let i = 0; i<st.length; i++){
  rev = st[i]+rev;
}
console.log(rev)



//Largest Number in Array
const l = [2,8,1,10]
let lar = l[0];
for (let i = 0; i<l.length; i++){
  if (l[i]> lar) {
    lar = l[i];
  }
}
console.log(lar);


//Count Vowels
const vowels = 'aeiouAEIOU';
const word = 'javascript';
let count = 0;
for (let i = 0; i<word.length; i++){
  if (vowels.includes(word[i])){
    count++
  }
}
console.log(count);


//Factorial
let x = 5;
let y = 1;
while (x>0){
  y *= x
  x--
}
console.log(y)


//Palindrome Check
const word = 'madam';
let i = 0;
let j = word.length-1;
let value = true;
while (i<=j){
  if (word[i] !== word[j]){
    value = false;
    break
  } else {
    i++;
    j--
  }
}
if (value === false){
  console.log('Not Palindrome')
}
else{
  console.log('Palindrome')
}
*/