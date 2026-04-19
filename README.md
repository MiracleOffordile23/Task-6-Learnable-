# Credit Card Validation using Regex

## Code

```javascript
const cardNumber = "4111 1111 1111 1111";

// remove spaces from the number 
const cleanNumber = cardNumber.replace(/\s/g, '');

// creating regular expressions
const visaRegex = /^4[0-9]{12}([0-9]{3})?$/; 
const mastercardRegex = /^5[1-5][0-9]{14}$/; 

// testing for matches
const isVisa = visaRegex.test(cleanNumber);
const isMastercard = mastercardRegex.test(cleanNumber);

// checking result 
if(isVisa) {
    console.log("This is a valid Visa Card");
} else if(isMastercard) {
    console.log("This is a valid Mastercard");
} else {
    console.log("Invalid Card number ");
}


## Explanation

 I used regular expressions to check if the card number matches Visa or Mastercard format.

. `[0-9]` means any digit
. `{}` is used to repeat digits
. `()` is for grouping
. `?` makes a part optional
. `.test()` checks if it matches

Visa starts with 4 and can be 13 or 16 digits.
Mastercard starts with 5 (1–5) and is 16 digits.
