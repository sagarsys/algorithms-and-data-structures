/**
 * Created by Sagar on 14-May-16.
 */

// Multiples of 3 and 5

var multiples = function(x, y, max) {

    var sum = 0;

    for (var i = 0; i < max; i++) {

        if (i % x === 0 || i % y === 0) {
            sum += i;
        }
    }

    console.log(sum);
};

multiples(3, 5, 1000);