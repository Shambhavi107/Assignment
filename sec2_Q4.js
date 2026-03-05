const celsiusToFahrenheit = (c) => (c * 9/5) + 32;

const fahrenheitToCelsius = (f) => (f - 32) * 5/9;

console.log("C to F:", celsiusToFahrenheit(20));
console.log("F to C:", fahrenheitToCelsius(68));