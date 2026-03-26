/*function voteligible(age){
var agecheck =new Promise((res,rej)=>{
    if(age>18)
        res("eligible to vote")
    else
        rej("not eligible to vote")
})
agecheck
.then((msg)=>console.log(msg))
.catch((err)=>console.log(err))
.finally(()=>console.log("thank you"))

}
voteligible(25)


console.log("A")
setTimeout(()=>{
    console.log("B")

},2000)

let per=new Promise((res,rej)=>{
    setTimeout(()=>{
        console.log("C")
    },3000)
})
console.log("D")  *


//await


let per=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("C");
    },3000)
})
async function hello() {
    console.log("A");
    let re=await per;
    console.log(re);
    console.log("B")
    
}
hello();
*/
//async without await
async function hello() {
    return "hello world";
    
}
console.log(hello())
