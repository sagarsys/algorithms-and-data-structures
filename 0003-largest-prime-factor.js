/*

 Largest prime factor
 Problem 3

 The prime factors of 13195 are 5, 7, 13 and 29.

 What is the largest prime factor of the number 600,851,475,143 ?

 */

 var primeFactorisation = function(n) {
    "use strict";
    var start = new Date().getTime();

    for (var i = 2; i < Math.floor(Math.sqrt(n)); i++) {

        if (n % i === 0) {

            //var count = 0;

            while (n % i === 0) {

                n = n / i;

                //count++;
            }

            //console.log( "Factors : [ i = " + i + " , count = " + count + " ] " )
        }
    }

    if (n !== 1) {

        var end = new Date().getTime();

        console.log("Largest Prime Factor of n : " + n +
            "\nExecution Time : " + (end - start) + "ms");
    }

};

primeFactorisation(600851475143);