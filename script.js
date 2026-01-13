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
