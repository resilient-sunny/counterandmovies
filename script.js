// let count = 99;
// console.log('Counter Script loaded');

const countDisplay = document.getElementById('count');
const initialCount = Number(countDisplay.textContent);
let count = initialCount;

const incrementButton = document.getElementById('increment');

// incrementButton.addEventListener('click', () =>{
//     count += 1;
//     countDisplay.textContent = count;
// });


const decrementButton = document.getElementById('decrement');

decrementButton.addEventListener('click',() => {
    count -= 1;
    countDisplay.textContent = count;
});

const resetButton = document.getElementById('reset');

resetButton.addEventListener('click', () =>{
    countDisplay.textContent = initialCount;
    count = initialCount;
});

function incrementFun(){
    count+=1;
    countDisplay.textContent = count;
};

incrementButton.addEventListener('click',incrementFun);