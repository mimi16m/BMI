function calculateBMI() {
    let weight = document.getElementById('weight').value;
    let height = document.getElementById('height').value;

    if (weight > 0 && height > 0) {
        let bmi = weight / ((height / 100) ** 2)
        let result = document.getElementById('result');
        result.innerHTML = `Your BMI is ${bmi.toFixed(2)}`;

        if (bmi < 18.5) {
            result.innerHTML += "<br> You are Underweight.";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            result.innerHTML += "<br> You have a normal weight.";
        } else {
            result.innerHTML += "<br> You are Obese.";
        }
    } else {
        alert("Please enter valid weight and height values.");
    }
}
