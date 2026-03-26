/*class display{

    constructor(greet){
        this.greet=greet;
    }
    greetnow(){
        console.log(`hello ${this.greet}`);
    }
}
var d=new display("alendher")
d.greetnow()  

class display{
    constructor(greet){
        this.greet=greet;
    }
    greetnow(){
        console.log(`hello ${this.greet}`);
    }
    static wish(){
        console.log("good morning")
    }
}
var d=new display("alendher")
d.greetnow()
display.wish()  

class person{
    constructor(fullname,address,age){
        this.fullname=fullname
        this.address=address
        this.age=age
    }

    displaydetails(){
        console.log(`nmae: ${this.fullname} ,adress:${this.address},age:${this.age}`)
    }
}
class trainer extends person{
    constructor(fullname,address,age){
        super(fullname,address,age)
    }
    displaydetails(){
        super.displaydetails();
        console.log("i am the new trainer")
    }
}
p1=new trainer("ALENDHER","HYDERABAD",23)
p1.displaydetails()


var arr= [5,7,4,3,12,46,32];
for(let i=0;i<arr.length;i++){
    setTimeout(()=>{
        console.log(arr[i])
    },(i+1)*1000)
}


function incr(){
    let i=0;
    function inner(){
        return i++;
    }
    return inner;
}
 var res=incr();
 console.log(res())
 console.log(res())
 console.log(res())


function multiply(a){
    return function(b){
        return a+b
    }
}
var double=multiply(2)
console.log(double(4))

*/
function hello(callback){
    setTimeout(()=>{
        console.log("hello world")
        callback();
    },5000)
}
function greet(){
    console.log("how are you")
}
hello(greet)