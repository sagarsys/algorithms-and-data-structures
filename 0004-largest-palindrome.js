/*

 Largest palindrome product
 Problem 4

 A palindromic number reads the same both ways. The largest palindrome made from the product of two 2-digit numbers is 9009 = 91 × 99.

 Find the largest palindrome made from the product of two 3-digit numbers.

 */

/*
var largestPalindrome = function( digits ) {

	var maxInRange = "",
	    maxProduct = 0;

	for ( var i = 1; i <= digits; i++ ) {
		maxInRange += "9";
	}

	maxInRange = parseInt( maxInRange, 10 );
	maxProduct = Math.pow( maxInRange, 2 );
	console.log( maxProduct );

	var isPalindrome = false;

	for ( var x = maxProduct; isPalindrome; x-- ) {

		console.log( x );

		var numArray = x.toString().split( "" ).map( Number );
		// console.log(numArray);

		if ( numArray[ 0 ] === numArray[ 5 ] &&
		     numArray[ 1 ] === numArray[ 4 ] &&
		     numArray[ 2 ] === numArray[ 3 ] ) {

			isPalindrome = true;
			// number is a palindrome
			var maxPalindrome = parseInt( numArray.join().replace( ",", "" ), 10 );
			console.log( maxPalindrome );
		}

	}


	// console.log( maxInRange + "," + maxProduct );

};

largestPalindrome( 3 );
*/

/**
 * Created by ssawuck on 8/25/2016.
 */

//
// A palindromic number reads the same both ways. The largest palindrome made from the product of two 2-digit numbers is 9009 = 91 × 99.
//
// Find the largest palindrome made from the product of two 3-digit numbers.

/// Steps:
// 1. Start at largest 3 digit number
// 2. Multiply largest number by itself
// 3. Check for palindrome
// 4. IF successful, stop
// 5. Else, Minus 1 from largest number and continue to step 3


var largestPalindrome = function(numOfDigits) {

    var n = numOfDigits;
    var largest = '';
    var testNum;
    var isFound = false;
    var palindromes = [];

    // generate largest number possible
    while (largest.length < n) {
        largest += 9;
    }
    largest = Number(largest);
    //console.log(typeof(largest));


    // Generic Function to multiply two numbers
    function multiply(a, b) {
        return a * b;
    }


    // Generic function to determine if a number is a palindrome
    function isPalindrome(num) {

        var s = num.toString();
        var s1 = s.slice(0, s.length / 2);
        var s2 = s.slice(s.length / 2, s.length);
        s2 = s2.split('').reverse().join('');

        // console.log(s);
        // console.log(s1);
        // console.log(s2);

        return (s1 === s2);

    }

    // find all palindromes
    // while ( !isFound ) {

    outerloop:
        for (largest; largest > 99; largest--) {

            var currentNum = largest;

            innerloop:
                for (currentNum; currentNum > 99; currentNum--) {

                    testNum = multiply(currentNum, largest);
                    //console.log(testNum);

                    isFound = isPalindrome(testNum);
                    //console.log(isFound);

                    if (isFound) {

                        console.log("Palindrome found : " + testNum);

                        var palindromes__temp = {};

                        palindromes__temp.palindrome = testNum;
                        palindromes__temp.factors = currentNum + " , " + largest;

                        // when a palindrome is found ==> save it to an array
                        palindromes.push(palindromes__temp);

                        // document.write( "<h1>Largest palindrome : " + testNum + "</h1><br>" );
                        // document.write( "<h3>Factors : " + largest + " , " + currentNum + "</h3>" );

                        // break outerloop;
                    }
                }

        }

    // compare the numbers in array to find the index of the largest palindrome
    // var largestPalindromeIndex = palindromes.findIndex(Math.max(palindromes.palindrome));
    // var largestPalindrome = palindromes[largestPalindromeIndex].palindrome;



    // largestPalindrome
    // var largestPalindrome = Math.max(palindromes.palindrome);

    // var largestPalindromeFactors = palindromes[largestPalindromeIndex].factors;

    //document.write( "<h1>Largest palindrome : " + largestPalindrome + "</h1><br>" );
    // document.write( "<h1>Largest palindrome : " + palindromes[largestPalindromeIndex].palindrome + "</h1><br>" );
    // document.write( "<h3>Factors : " + largest + " , " +  palindromes[largestPalindromeIndex].factors + "</h3>" );

    var max = 0;
    var maxFactors = '';

    for (var i = 0; i < palindromes.length; i++) {
        if (palindromes[i].palindrome > max) {
            max = palindromes[i].palindrome;
            maxFactors = '';
            maxFactors = palindromes[i].factors;
        }
    }

    console.log(max + " , " + maxFactors);
    document.write("<h1>Largest palindrome : " + max + "</h1><br>");
    document.write("<h3>Factors : " + largest + " , " + maxFactors + "</h3>");

    //palindromes.palindrome.findIndex[]

};

window.onload = largestPalindrome(3);



// window.onload = (function largestPalindrome() {
//
//     var largest = 999;
//
//     //var n = this.numOfDigits;numOfDigits
//
//     // init currentNumber with largest num
//     // var currentNumber;
//     var numToTest;
//     var isFound = false;
//
//     function multiply( a , b ) {
//         return a * b;
//     }
//
//     function isPalindrome(num) {
//
//         var s = num.toString();
//         var s1 = s.slice(0, s.length/2);
//         var s2 = s.slice(s.length/2, s.length);
//         s2 = s2.split('').reverse().join('');
//
//         console.log(s);
//         console.log(s1);
//         console.log(s2);
//
//         return (s1 === s2);
//
//     }
//
//
//     function findPalindrome(num) {
//
//         var currentNumber = num;
//
//         for(currentNumber; currentNumber > 0; currentNumber--) {
//
//             numToTest = multiply(largest, currentNumber);
//
//             // console.log(numToTest);
//             //console.log(currentNumber);
//
//             var found = isPalindrome(numToTest);
//             console.log(numToTest);
//             console.log(found);
//
//             if (found) {
//                 isFound = true;
//                 break;
//             }
//         }
//     }
//
//     while (!isFound) {
//         for(largest; largest > 0; largest--) {
//
//             findPalindrome(largest);
//
//         }
//     }
//
//     console.log("Done!");
//     //return numToTest;
//
// })();
