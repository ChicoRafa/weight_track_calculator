enum ActivityLevel {
    HIGH = 1.725,      // High activity - intense exercise 6-7 days/week
    MODERATE = 1.55,   // Moderate activity - moderate exercise 3-5 days/week  
    LOW = 1.375        // Low activity - light exercise 1-3 days/week
}

let userAge: number;
let userWeight: number;
let userHeight: number;
let userGender: boolean; // true = Woman, false = Man
const weightInput: HTMLInputElement = document.getElementById("weight") as HTMLInputElement;
const heightInput: HTMLInputElement = document.getElementById("height") as HTMLInputElement;
const ageInput: HTMLInputElement = document.getElementById("age") as HTMLInputElement;
const genderInput: HTMLSelectElement = document.getElementById("gender") as HTMLSelectElement;
const activityLevelInput: HTMLSelectElement = document.getElementById("activity") as HTMLSelectElement;
const calculateButton: HTMLButtonElement = document.getElementById("calculateButton") as HTMLButtonElement;
const bmrInput: HTMLInputElement = document.getElementById("bmr") as HTMLInputElement;
const tdeeInput: HTMLInputElement = document.getElementById("tdee") as HTMLInputElement;
const calMinInput: HTMLInputElement = document.getElementById("calMin") as HTMLInputElement;
const calMaxInput: HTMLInputElement = document.getElementById("calMax") as HTMLInputElement;


calculateButton.addEventListener("click", retrieveData);


function calculateBMR(userWeight: number, userHeight: number, userAge: number, userGender: boolean): number {
    // Calculate BMR based on gender using Mifflin-St Jeor Equation
    if (userGender) {
        // Formula for women
        return 655.1 + (9.563 * userWeight) + (1.850 * userHeight) - (4.676 * userAge);
    } else {
        // Formula for men
        return 66.47 + (13.75 * userWeight) + (5.003 * userHeight) - (6.755 * userAge);
    }
}

function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
    // Calculate TDEE by multiplying BMR by activity factor
    return bmr * activityLevel;
}

function calculateOptimalCalories(tdee: number): { min: number, max: number } {
    // For weight maintenance: TDEE ± 10%
    // Min: 90% of TDEE (slight deficit for lean maintenance)
    // Max: 110% of TDEE (slight surplus for muscle gain)
    const min = Math.round(tdee * 0.9);
    const max = Math.round(tdee * 1.1);
    
    return { min, max };
}

function validateInput(value: number, fieldName: string, minValue: number = 0): boolean {
    if (isNaN(value) || value <= minValue) {
        alert(`Please enter a valid ${fieldName} (must be greater than ${minValue})`);
        return false;
    }
    return true;
}

function validateAllInputs(weight: number, height: number, age: number): boolean {
    if (!validateInput(weight, "weight", 0)) return false;
    if (!validateInput(height, "height", 0)) return false;
    if (!validateInput(age, "age", 0)) return false;
    
    return true;
}

function getActivityLevel(selectValue: string): ActivityLevel {
    switch (selectValue) {
        case "1": return ActivityLevel.HIGH;
        case "2": return ActivityLevel.MODERATE;
        case "3": return ActivityLevel.LOW;
        default: return ActivityLevel.MODERATE; // Default fallback
    }
}

function retrieveData(event: Event): void {
    let weight: number, height: number, age: number, activityLevel: ActivityLevel, bmr: number, tdee: number;
    let gender: boolean;
    event?.preventDefault();

    // Get input values
    weight = conversionToValidInputFromElement(weightInput);
    height = conversionToValidInputFromElement(heightInput);
    age = conversionToValidInputFromElement(ageInput);
    
    // Validate all inputs before proceeding
    if (!validateAllInputs(weight, height, age)) {
        return; // Stop execution if validation fails
    }
    
    gender = genderInput.value === "1"; // "1" = Woman (true), "2" = Man (false)

    // Get activity level using enum
    activityLevel = getActivityLevel(activityLevelInput.value);

    // Calculate BMR first
    bmr = calculateBMR(weight, height, age, gender);
    
    // Then calculate TDEE using the BMR
    tdee = calculateTDEE(bmr, activityLevel);
    
    // Calculate optimal calorie ranges
    const optimalCalories = calculateOptimalCalories(tdee);
    
    // Display all results in HTML fields
    bmrInput.value = Math.round(bmr).toString();
    tdeeInput.value = Math.round(tdee).toString();
    calMinInput.value = optimalCalories.min.toString();
    calMaxInput.value = optimalCalories.max.toString();
}

function conversionToValidInputFromElement(input: HTMLInputElement): number {
    let value: number | any;
    value = parseFloat(input.value);

    if (isNaN(value)) value = 0;
    return value;
}