// myFlat() - Flattens nested arrays up to specified depth

if(!Array.prototype.myFlat){
    Array.prototype.myFlat = function(depth=1){
        if(this==null){
            throw new TypeError('Array.prototype.myFlat called on null or undefined');
        }
        const array = Object(this);
        const length = array.length >>> 0;

        function flattenHelper(arr,d){
            const result =[];
            for(let i=0;i<length;i++){
                if(i in arr){
                    const element =arr[i];
                    if(Array.isArray(element) && d>0){
                        //recursive flatten
                        result.push(...flattenHelper(element,d-1));
                    }else{
                        result.push(element);
                    }
                }
            }
            return result;
        }
        return flattenHelper(array,depth);
    };
}

const arr = [1,[2,3],[4,[5]]];
const result = arr.myFlat(1);
console.log(result);
//o/p : [ 1, 2, 3, 4, [ 5 ] ]

const ans = arr.myFlat(2);
console.log(ans);
//o/p : [ 1, 2, 3, 4, 5 ]
