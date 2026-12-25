// delivery.js - მიტანის კალკულატორი
// Rules: მიტანა უფასოა წევრებისთვის ან 50-ზე მეტი შეკვეთისთვის. სხვა შემთხვევაში კოსტია 3 ლარი პლუს 0.5 ლარი ყოველ კილომეტრზე.

// data
let orderTotal = 20;
let distanceKm = 15;
let isMember = false;

// calculation
let deliveryFee = 3 + (distanceKm * 0.5);

// decision
let finalFee;
if (isMember || orderTotal >= 50) {
    finalFee = 0;
} else {
    finalFee = deliveryFee;
}

// result
console.log(`შეკვეთის ჯამია ${orderTotal} ლარი, მანძილი - ${distanceKm} კმ. მიტანის საფასური შეადგენს ${finalFee} ლარს.`);