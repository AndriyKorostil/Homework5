// 1. Вибір зі списку (switch)
let drink = "Чай"; // Може бути "Кава", "Чай", "Сік"

switch (drink) {
    case "Кава":
        console.log("Ви обрали Каву");
        break;
    case "Чай":
        console.log("Ви обрали Чай");
        break;
    case "Сік":
        console.log("Ви обрали Сік");
        break;
    default:
        console.log("Невідомий варіант");
}

// 2. Перевірка дня тижня
let day = "субота"; // Наприклад, "понеділок", "неділя"

switch (day.toLowerCase()) {
    case "понеділок":
    case "вівторок":
    case "середа":
    case "четвер":
    case "п’ятниця":
        console.log("Це робочий день");
        break;
    case "субота":
    case "неділя":
        console.log("Це вихідний день");
        break;
    default:
        console.log("Невірно введений день");
}

// 3. Визначення пори року
let month = 7; // число від 1 до 12

if (month === 12 || month === 1 || month === 2) {
    console.log("Зима");
} else if (month >= 3 && month <= 5) {
    console.log("Весна");
} else if (month >= 6 && month <= 8) {
    console.log("Літо");
} else if (month >= 9 && month <= 11) {
    console.log("Осінь");
} else {
    console.log("Невірний номер місяця");
}

// 4. Світлофор
let color = "жовтий"; // "червоний", "зелений", "жовтий"

switch (color.toLowerCase()) {
    case "червоний":
        console.log("Стоп");
        break;
    case "зелений":
        console.log("Йти");
        break;
    case "жовтий":
        console.log("Чекати");
        break;
    default:
        console.log("Невідомий колір");
}

// 5. Калькулятор з перевіркою ділення на нуль
let a = 10;
let b = 0;
let operator = "/"; // "+", "-", "*", "/"

switch (operator) {
    case "+":
        console.log("Результат:", a + b);
        break;
    case "-":
        console.log("Результат:", a - b);
        break;
    case "*":
        console.log("Результат:", a * b);
        break;
    case "/":
        if (b !== 0) {
            console.log("Результат:", a / b);
        } else {
            console.log("Помилка: ділення на нуль!");
        }
        break;
    default:
        console.log("Невідомий оператор");
}