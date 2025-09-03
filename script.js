// // this keyword (this keyword by default window object ko refer karta hai) 

// //1
// console.log( this)

// //2
// function abhi(){
//       console.log( this)
// }
// abhi();

// //3
// new abhi();

// //4
// let obj = {
//       id : 1,
//       fname : "abhi",
//       lname: "sen",
//       data : function(){
//             console.log(this)
//       }
// }
// obj.data();

// //5
// let obj2 = {
//       id : 1,
//       fname : "abhi",
//       lname: "sen",
//       data : function(){
//               console.log(this)
//             }
// }
// obj2.data();

// //6
// let obj3 = {
//       id : 1,
//       fname : "abhi",
//       lname: "sen",
//       data : ()=>{
//               console.log(this)
//             }
// }
// obj3.data();

// //7
// let abhi2 =()=>{
//       console.log(this)
// }
// abhi2();

// //8 
// let obj4 = {
//       id : 1,
//       fname : "abhi",
//       lname: "sen",
//       data : function(){
//           const datafunc = ()=> {

//                    console.log(this)  
//             }
//            datafunc()
//             }
// }
// obj4.data();


// //9
// let obj5 = {
//       id : 1,
//       fname : "abhi",
//       lname: "sen",
//       data : function(){
//             function amit(){
//                  console.log(this)
//             }
//              amit()
//             }
// }
// obj5.data();

// //10
// let obj6 ={
//    id : 101,
//    fname : 'abhi',
//    data : ()=>{
//       console.log(this)
//    }
// }

//11
// let obj1 = {
//       id : 101,
//       fname : 'abhi',
//       lname : ()=>{
//             console.log(this)
//       }
// }
// obj1.lname()

// // shallow copy 
// let obj1 = {
//       id : 101,
//       fname : 'abhi',
//       lname : 'sen'
// }

// // let obj2 = obj1;
// // let obj2 = Object.assign(obj1)
// let obj2 = {...obj1}

// obj2.id=105;
// obj2.fname = 'amit'
// obj2.rest = 'kal'
// console.log(obj1);
// console.log(obj2);

// deep copy 
// let obj1 = {
//       id : 101,
//       fname : 'abhi',
//       lname : 'sen'
// }
// // let obj2 = JSON.parse(JSON.stringify(obj1));
// let obj2 = structuredClone(obj1)

// obj2.id=105;
// // obj2.fname = 'amit'
// obj2.rest = 'kal'
// obj1.fname = 'vijay'
// console.log(obj1);
// console.log(obj2);


//shallow copy with array 
// isme nested array me changes hoga root me nhi hoga
// let arr1 = [1,3,[4,5],6]
// // let arr2 = Array.from(arr1) 
// // let arr2 = [...arr1]
// // let arr2 = arr1.slice();
// // let arr2 = arr1.concat();
// arr1[0]=100;
// arr2[2][0]=50;
// console.log(arr1); //does not change arr2
// console.log(arr2);

// let arr1 = [1,3,4,[56,7,8],7,8]
// // let arr2 = structuredClone(arr1);
// let arr2 = JSON.parse(JSON.stringify(arr1));
// arr2[2]=66;
// arr2[3][1]=66;
// arr1[3][1]=100;
// arr1[1]=24;
// console.log(arr1);
// console.log(arr2);

