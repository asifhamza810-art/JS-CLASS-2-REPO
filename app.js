//CHAPTER 21 - 25:
//q1:
var fname = prompt("ENTER YOUR FIRST NAME");
var lname = prompt("ENTER YOUR LAST NAME");
var fullname = fname + " " +lname;
document.write("YOUR NAME IS:" +fullname+"<br>");

//q2:
var fav = prompt("PLZZTELL US YOUR MOBILE'S NAME");
var string = fav.length;
document.write("YOUR PHONE: " +fav+"<br>");
document.write("LENGTH OF STRINGS YOU ENTERED: "+string+"<br>");

//q3:
var animal = prompt("ENTER YOUR FAV 🔥 ANIMAL'S NAME");
var alphabet = "a";
var times = 0;
for(i = 0 ; i < animal.length; i++){
    if (animal[i] === alphabet){
        times++
    }
}
document.write("YOUR FAVOURITE ANIMAL IS: "+animal+"<br>");
document.write("The length of letter A in this is: "+times+"<br>");

//q4:
var fruit = prompt("ENTER A FRUIT'S NAME");
var last = fruit.lastIndexOf("a");
document.write("YOUR FRUIT IS: "+fruit+"<br>");
document.write("LAST INDEX OF A IS: "+last+"<br>");

//q5:
var fear = prompt("ENTER WHAT YOUR'E AFRAID OF:");
var last2 = fear.at(3);
document.write("YOUR FRUIT IS: "+fear+"<br>");
document.write("YOUR THIRD INDEX IS: "+last2+"<br>");

//q6:
var first = prompt("ENTER YOUR FIRST NAME");
var end = prompt("ENTER YOUR LAST NAME");
var full = first.concat( " "+end);
document.write("YOUR FULL PERFECT NAME IS: "+full+"<br>");

//q7:
var city = prompt("ENTER A CITY NAME");
var city2 = prompt("ENTER THE REPLACEMENT CITY FOR IT");
document.write("CITY: "+city+"<br>");
var city3 = city2.replace(city);
document.write("REPLACEMENT: "+city3+"<br>");

//q8:
var type = prompt("WITE A SENTENCE WITH 2 OR 3 AND ok");
var type2 = type.replace("and" , "&");
document.write(type+"<br>");
document.write(type2+"<br>");