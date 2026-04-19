const cardNumber = "4111 1111 1111 1111";


const cleanNumber = cardNumber.replace(/\s/g, '');


const visaRegex = /^4[0-9]{12}([0-9]{3})?$/; 
const mastercardRegex = /^5[1-5][0-9]{14}$/; 



const isVisa = visaRegex.test(cleanNumber);
const isMastercard = mastercardRegex.test(cleanNumber);


if(isVisa) {
    console.log("This is a valid Visa Card");
} else if(isMastercard) {
    console.log("This is a valid Mastercard");
} else {
    console.log("Invalid Card number ");

}