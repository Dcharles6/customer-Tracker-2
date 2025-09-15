//code begins here
let customers = [
    {sku: "A001", name: "Jourdain", email:"jourdaindelabastide1@gmail.com", Purchase:"Mouth Guard"},
    {sku: "A002", name: "Benny", email:"Benny301@gmail.com", Purchase:"Boxing Gloves"},
    {sku: "A003", name: "Jonathan", email:"Jonathanp@gmail.com", Purchase:"Head Guard"},];
// Add and remove data
customers.push({sku: "A004", name: "Jerry", email:"Jerry@gmail.com", Purchase:"Boxing Shoes"});
//remove the first customer
letremovecustomer=customers.shift();
console.log("removed: ${removecustomer.name}");
//update email of one custotmer
customers[1].email="Benny605@gmail.com";
// add a new purchase to customer
customers[2].Purchase="Boxing Gloves";
//display all customer
customers.forEach(function(customer){
    console.log("SKU:", customer.sku, "Name:", customer.name, "Email:", customer.email, "Purchase:", customer.Purchase);
});
//code ends here