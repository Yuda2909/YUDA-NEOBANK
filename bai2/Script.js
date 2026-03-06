// let a= 10,b=5;
// console.log(a == b);
// console.log(a > b);
// console.log(a < b);
// console.log(a != b);

// console.log(5 !== 5);
// console.log(5 === '5'); 

console.log("(￣y▽￣)╭ Ohohoho.....");

//nhap tu ban phim
//let age = prompt("nhap tuoi cua ban: ");

//cau lenh if else
// let age = 0;

// if (age < 18) {
//     console.log("may la thanh nien");
// } else if (age >= 10) {
//     console.log("may la thieu nien");
// } else {
//     console.log("may la thieu nhi");
// }

// if else example


// let score = 10;
// if (score >= 8.5) {
//     console.log("A");
// } else if (score >= 7.8 ) {
//     console.log("B+");
// } else if (score >= 7.0) {
//     console.log("B");
// } else if (score >= 6.3) {
//     console.log("C+");
// } else if (score >= 5.5) {
//     console.log("C");
// } else if (score >= 4.8) {
//     console.log("D+");
// } else if (score >= 4.0) {
//     console.log("D");
// }  else if (score >= 3.0) {
//     console.log("F+");
// } else if (score >= 0.0) {
//     console.log("F");
// }



/////////////////////////////////////////////////////cau lenh switch case
// let diem = 10;
// switch (true) {
//     case (diem >= 8.5 && diem <= 10):
//         console.log("A");
//         break;
//     case (diem >= 7.8 && diem < 8.5):
//         console.log("B+");    
//         break;
//     case  (diem >= 7.0 && diem < 7.7):
//         console.log("B");    
//         break;
//     case  (diem >= 6.3 && diem < 6.9):
//         console.log("C+");
//         break;
//     case  (diem >= 5.5 && diem < 6.2):
//         console.log("C");    
//         break;
//     case  (diem >= 4.8 && diem < 5.4):
//         console.log("D+");    
//         break;
//     case  (diem >= 4.0 && diem < 4.8):
//         console.log("D");    
//         break;
//     case  (diem >= 3.0 && diem < 3.9):
//         console.log("F+");    
//         break;
//     case  (diem >= 0.0 && diem < 2.9):
//         console.log("F");    
//         break;
    
//     default:
//         console.log("ai biết");
//         break;
// }

//////////////////////////////////////////////////////////vong lap for
for (let i = 1; i <= 5; i++) {
    console.log("i =", i);
} 

let i = 0;
while (i < 4 ) {
    console.log("YUDA", i);
    i++;
}

/////////////////////////////////////////////////////////ham function 
function chaohoi(hi){
    console.log("Hello " + hi);

}
chaohoi("YUDA"); 

function cong(a, b){
    return a + b;
}
console.log("5 + 10 =", cong(5, 10));

let kq = cong (5, 10);
console.log("kq =", kq);

function tru (a,b){
    return a - b;
}
let hieu = tru (10,5);
console.log(hieu);

////////////////////////////////bai tap tinh diem trung binh va xep loai
let toan= 8;
let anh=5; 
let van=8;



function tinhDiemTB(toan, anh, van){
    return (toan + anh + van) / 3;
}
let diemTB = tinhDiemTB(toan, anh, van);
console.log("Diem TB =", diemTB);

function xepLoai(diemTB){
    if (diemTB >= 8.0){
        return "Gioi";
    } else if (diemTB >= 6.5){
        return "Kha banh";
    } else if (diemTB >= 5.0){
        return "Trung Binh";
    } else {
        return "Yeu";
    }
}

let loai = xepLoai(diemTB);
console.log("Xep hang hutech :", loai);
