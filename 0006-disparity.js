function isEven(n) {
   return n % 2 == 0;
}

function isOdd(n) {
   return Math.abs(n % 2) == 1;
}

const findOutlier = (integers) => {
    const [first, second, third] = integers;

    const evenCount = [first, second, third].filter(isEven).length;
    const isOddDominant = evenCount <= 1;

    let outlier = 0;

    for (const int of integers) {
        if (isOddDominant) {
            if (isEven(int)) {
                outlier = int;
                break;
            }
        } else {
            if (isOdd(int)) {
                outlier = int;
                break;
            }
        }
    }

    return outlier;
}

console.log([0, 1, 2], '=>',findOutlier([0, 1, 2]));
console.log([0, 1, 0], '=>', findOutlier([0, 1, 0]));
console.log([1, 2, 3], '=>', findOutlier([1, 2, 3]));
console.log([2,6,8,10,3], '=>', findOutlier([2,6,8,10,3]));
console.log([1,6,8,10,4], '=>', findOutlier([1,6,8,10,4]));
console.log([1,3,5,10,7], '=>', findOutlier([1,3,5,10,7]));