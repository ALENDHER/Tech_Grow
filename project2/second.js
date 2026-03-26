/*let alien  = {
    name:"alendher",
    coures:"node js",
    'coures time': 3

}

console.log(alien.coures)
console.log(alien.name)
console.log(alien['coures time'])*/
 
//sum of digits
/*var num = 4678
var sum=0,temp=0;
while(num>0) {
    temp=num %10 
    sum+=temp
    num=parseInt(num/10)
}
console.log("sum of digits "+ sum) */

//reverse of number
/*var num = 1230
var count=0,rem=0,sum="";
while(num>0){
    rem=num%10;
    sum+=rem;
    num=parseInt(num/10);
}
console.log("resver of number is "+sum)  */
 

//armstrong
/*var num = 153;
var copy=num;
var count=0,rem=0,sum=0;
while(num>0){
    num=parseInt(num/10)
    count++;
}

num=copy
while(num>0){
    rem=num%10;
    sum+=rem**count;
    num=parseInt(num/10);
   
}
console.log(copy==sum? "armstrong number":"not a armstrong number")
console.log(count)   */

//arrays
 /*
var arr=[2,4,5,8,3]
 for(let i of arr){
    if(i%2==0)
        console.log(i)
 }
*/

// max number in arr
var arr=[5,6,7,2,9,2,4]
max=arr[0]
for(let i of arr){
    if(max<i){
        max=i
    }
}
console.log(max)