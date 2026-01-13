// JavaScript Conditional (Betingelse)

// if/else statement (enten/eller påstand)

const userAge = 18;
// If <--(if/else statemente) userAge<--(Variable name) is bigger (>) or the same (=) as 18 (Varible value)
if (userAge > 18) {
  // log this message
  console.log('User is over 18');
} else {
  // else if NOT userAge is bigger or same as 18
  // log this message
  console.log('User is under 18');
}
// if userAge is under/smaller then 18
if (userAge < 18) {
  console.log('User is under 18');
} else if (userAge === 18) {
  // userAge is same datatype and value as 18
  console.log('User is exactly 18');
} else {
  //userAge is more then 18
  console.log('User is over 18');
}


// 
// 

const userName = "Sander"
const clock = 1203;

if (clock >=930 && clock <= 959)  {
  console.log ("Oppmøte på Kodeloftet");

} else if (clock >=1000 && clock <= 1059) {
  console.log("Undervisning pågår");

} else if (clock >= 1100 && clock <= 1110) {
  console.log("Pause i undervisningen");

} else if (clock >= 1111 && clock <= 1159) {
  console.log ("Undervisning pågår");
}
else
{
  console.log("Undervisningen er over");
}


// 
// 
// Koden under er feil, fungerer ikke.
const loginButton = document.querySelector
("#loginButton");

loginButton.addEventListener("click", function () {
  event.preventDefault();

  const userEmail = document.querySelector("#userEmail").value;

  const userPassword = document.querySelector("userPassword").value;

  if ((!userEmail == "") && (!userPassword =="")) {
    console.log("Data utfylt er:" + userEmail + " " + userPassword);
  } else {
    console.log ("Something went wrong");
    console.error("something wrong:");
  }
});