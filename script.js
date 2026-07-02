const array = [ 2, 6, 47, 12, 14, 97, 24, 3, 0, -6, -2, -4]

console.log("The Array is:" , array);

//Arrow Function:
const max = (maxno) => {
    return Math.max(...maxno)
}
console.log("The Maximum number is:" , max(array));

// Anonymous Function:
const sumofElement = function(sumof){
    let total = 0;
    for(let i=0; i < sumof.length; i++){
        total+= sumof[i];
    }
    return total;
}
console.log("The sum of all Element is:" , sumofElement(array))

//Named Function:
function oddNumber(oddno){
    let  count = 0;
    for(let i = 0; i < oddno.length; i++){
        if(oddno[i] % 2 !==0){
            count+=1
        }
    }
    return count;
}
console.log("Count of odd number:" , oddNumber(array) );
