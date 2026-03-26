//creating array
// var marvel=["ironman","apt armeria","thor","black path"]
// console.log(marvel)
//adding elements into array by push
/* marvel.push("sai krishna")
console.log("updated array "+ marvel) */

//to delect element by pop
/* console.log(marvel)
marvel.pop()
console.log(marvel)  */

//to remove first elament in array
/* marvel.shift()
console.log(marvel)  */

//to insert an element at first
/* marvel.unshift("sai krishna")
console.log(marvel) */

//to erase the value at place by delect
/*delete marvel[2]
console.log(marvel) */
/*
marvel.splice(1,2)  // to delect element at postion ,number of elements to delect
marvel.splice(1,1,"sai") // to replace at postion
marvel.splice(1,0,"sai") // to insert at postion
console.log(marvel)  */

// slice opertion
/*
var favheros= marvel.slice(2,4)
console.log(favheros)
*/

//indexof
/*
var favheros=marvel.indexOf("thor")
console.log(favheros)  */

//sort to sort elements in a array
/*
var favheros=marvel.sort()
console.log(favheros)
*/

//join is convert the array into string
// console.log(marvel.join())

//concat is usedto merge to two arrays
/*
var dec=["batman","joker"]
var favheros=marvel.concat(dec)
console.log(favheros) */

//forEach is used to itrate all elements in array by applying fuction
// it will not create new array
/* var marvel=[3,5,6,9,23]
marvel.forEach(multiplywith2)
function multiplywith2(a){
    console.log(a**2)
}
 */

//map 
/*
var arr=[5,6,7,3,6]
console.log(arr)
var updatedarr=arr.map((a)=>a*2)
console.log(updatedarr)
*/

var arr=[5,6,7,3,6]
console.log(arr)
var updatedarr=arr.filter((a)=>a%2==0)
console.log(updatedarr)
