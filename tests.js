
function runUnitTests() {
    console.log("Початок модульного тестування");

    console.assert(
        validateInput("Крем для обличчя") === true,
        "Помилка: коректний текст"
    );

    console.assert(
        validateInput("") === false,
        "Помилка: порожній рядок"
    );

    console.assert(
        validateInput("   ") === false,
        "Помилка: рядок із пробілів"
    );

    console.assert(
        validateInput(123) === false,
        "Помилка: неправильний тип даних"
    );

    console.assert(
        isValidState("content") === true,
        "Помилка: допустимий стан content"
    );

    console.assert(
        isValidState("loading") === true,
        "Помилка: допустимий стан loading"
    );

    console.assert(
        isValidState("unknown") === false,
        "Помилка: недопустимий стан"
    );

    console.assert(
        isValidState("") === false,
        "Помилка: порожній стан"
    );

    console.log("Модульне тестування завершено");
}

runUnitTests();
