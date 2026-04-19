alert("Welcome to BMI Calculator");


var weight = Number(prompt("Enter your weight in kg:"));
var height = Number(prompt("Enter your height in meters:"));


var bmi = weight / (height * height) ;
bmi=bmi.toFixed(1)


console.log("Your BMI is: " + bmi);

if (bmi < 18.5) {
    alert("Your BMI is " + bmi + "\nUnderweight" );
}
else if (bmi >= 18.5 && bmi < 25) {
    alert("Your BMI is " + bmi + "\nNormal weight");
}
else if (bmi >= 25 && bmi < 30) {
    alert("Your BMI is " + bmi + "\nOverweight");
}
else {
    alert("Your BMI is " + bmi + "\nObese");
}