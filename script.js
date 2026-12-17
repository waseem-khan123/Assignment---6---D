let create a prompt

let role = prompt("Enter your role");

switch (role) {
  case "Admin":
    alert("Full system access");
    break;
  case "Manager":
    alert("Team management access");
    break;
  case "Developer":
    alert("code access");
    break;
  case "intern":
    alert("Limited access");
  default:
    alert("please enter your correct role ");
    break;
}

let payment = prompt("Enter your payment Method");

switch (payment) {
  case "credit":
    alert("credit card");
    break;
  case "debit":
    alert("Debit card");
    break;
  case "upi":
    alert("UPI payment");
    break;
  case "cod":
    alert("cash on delivery");
    break;
  default:
    alert("please enter your correct payment method");
}

let status = prompt("Enter your Order status");

switch (status) {
  case "placed":
    alert("Your order has been successfully placed.");
    break;
  case "packed":
    alert("Your order has been packed and is ready for shipping");
    break;
  case "shipped":
    alert("your order has been shipped");
    break;
  case "delivered":
    alert("Your order has been successfully delivered");
    break;
  case "cancelled":
    alert("Your order has been cancelled");
    break;
  default:
    alert("please enter your correct order status");
}

let officeDay = prompt("Enter your Day and wait and check the office day");

switch (officeDay) {
  case "Monday":
    alert("Working Day");
    break;
  case "Tuesday":
    alert("Working Day");
    break;
  case "Wednesday":
    alert("working day");
    break;
  case "Thursday":
    alert("Working day");
    break;
  case "Friday":
    alert("Working day");
    break;
  case "Saturday":
    alert("Half day");
    break;
  case "Sunday":
    alert("Holiday");
    break;
  default:
    alert("Please enter your correct day ");
}
