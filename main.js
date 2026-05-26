// const bodyE1 = document.body;
// const toggleBtn = document.querySelector(`.btn-toggle`);
// toggleBtn.addEventListener(`click`, function () {
//     if (bodyE1.style.backgroundColor === `black`) {
//         bodyE1.style.backgroundColor = `white`;
//         bodyE1.style.color = `black`;
//     }else {
//         bodyE1.style.backgroundColor = `black`;
//         bodyE1.style.color = `white`; 
//     }
    
// });

const bodyE1 = document.querySelector("body");
const toggleBtn = document.querySelector(`.btn-toggle`);
toggleBtn.addEventListener('click', function () {
    if (bodyE1.style.backgroundColor === `black`) {
        bodyE1.style.backgroundColor = `white`;
        bodyE1.style.color = `black`;
    }else{
        bodyE1.style.backgroundColor = `black`;
        bodyE1.style.color = `white`;
    }
    
});