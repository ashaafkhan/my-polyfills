//myForEach()- Executes a function once for each array element

if(!Array.prototype.myForEach){
    Array.prototype.myForEach = function(callback,thisArg){
    if(typeof callback !== 'function'){
        throw new TypeError(callback + ' is not a function');
    }
    if(this == null){
        throw new TypeError('Array.prototype.myForEach called on null or undefined');
    }
    const array = Object(this);
    const length = array.length >>> 0;
    for(let i=0;i<length;i++){
        if(i in array){
            callback.call(thisArg,array[i],i,array);
        }
    }
    //forEach returns undefined ie. doesn't return anything
   };
}

const arr = [1,2,3,4,5];
arr.myForEach((value,index)=>{
    console.log(index,value);
});