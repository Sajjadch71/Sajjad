// const massmark = 78;
// const heightmark = 1.69;
// const massjhon = 92;
// const heightjhon = 1.95;

// const BMImark = massmark / heightmark **2;
// const BMIjhon = massjhon / heightjhon **2;

// console.log(BMImark, BMIjhon);


const details1  = [17, 21, 23];
const details2 = [12, 5, -5, 0, 4];

console.log(`... ${details1[0]}C... ${details1[1]}C...${details1[2]}`);

const printForecast = function(arr){
    let str = ''; 
    for(let i = 0; i < arr.length; i++) {
        str = str + `${arr[i]}C`;
    }
    console.log(str);
};
printForecast(details1);



// const details1  = [17, 21, 23];
// const details2 = [12, 5, -5, 0, 4];

// console.log(`... ${details1[0]}C... ${details1[1]}C...${details1[2]}C`);

// const printForecast = function(arr){
//     let str = "";
//     for(let i = 0; i < arr.length; i++) {
//         str = str + `${arr[i]}C `;
//     }
//     console.log(str);
// };
// printForecast(details1);
