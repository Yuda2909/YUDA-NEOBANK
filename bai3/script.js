document.getElementById('magicButton').addEventListener('click', function() {
    alert('Cảm ơn bạn đã ghé thăm Y U D A! Chúc một ngày tốt lành ✨');
});

console.log("Yuda");
//array
let mangSoNguyen = [1,2,3,4,5,6,7,8,9,10];
console.log(mangSoNguyen);
//object

let traicay = ['tao', 'cam', 'mit', 'xoai'];
console.log(traicay);


//////////////////////////////object (03/02/2026)
console.log("yuda - bài 5");

let obj = {};
function yuda (name, age) {
    obj.name = name;
    obj.age = age;
}
yuda("Yuda", 21);
console.log(obj);

let aduy = {};
function aduyInfo (name, age) {
    aduy.name = name;
    aduy.age = age;
}
aduyInfo("Aduy", 22);
console.log(aduy);

let obj3 = {};
obj.name = "Yuda";
obj.great = function() {
    console.log(`Hi, my name is ${this.name}`);
};
obj.great();

////object method
let obj4 = {
    name: "Yuda",
    great: function() {
        console.log(`Hi, my name is ${this.name}`);
    }
};
obj4.great(); 

//object constructor
function Person(name, age) {
    this.name = name;   
    this.age = age;
    this.great = function() {
        console.log(`Hi, my name is ${this.name} and I'm ${this.age} years old.`);
    };
}
let person1 = new Person("Yuda", 21);
let person2 = new Person("Aduy", 22);
person1.great();
person2.great();
console.log(person1);
console.log(person2); 
//////////////////////////////object (03/02/2026)

