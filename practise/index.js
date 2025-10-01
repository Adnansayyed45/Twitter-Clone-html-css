const hello = "hello world";
console.log(hello);

function age(age_user) {
  if (age_user >= 18) {
    console.log(age_user, "you are eligible to vote");
  } else if (age_user <18) {
    console.log(age_user, 'you are not eligible to vote');
  } else {
    console.log("thankyou");
  }
}
age(10);
