
function calculate() {
    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);
    const c = Number(document.getElementById("c").value);

    let left = Number(document.getElementById("left").value);
    let right = Number(document.getElementById("right").value);

    const eps = Number(document.getElementById("eps").value);

    const result = document.getElementById("result");
    const analytic = document.getElementById("analytic");
    const log = document.getElementById("log");

    log.innerHTML = "";

    // Перевірка вхідних даних
    if (![a, b, c, left, right, eps].every(Number.isFinite) ||
        a === 0 || left >= right || eps <= 0) {

        result.innerHTML =
            '<span class="error">Помилка! Перевірте введені дані.</span>';

        analytic.innerHTML = "Обчислення неможливе.";
        return;
    }

    // Квадратне рівняння
    function f(x) {
        return a * x * x + b * x + c;
    }

    let fa = f(left);
    let fb = f(right);

    let root = null;
    let iterations = 0;

    // Початкові значення
    log.innerHTML +=
        "Початковий інтервал: [" +
        left + "; " + right + "]<br>";

    log.innerHTML +=
        "f(a) = " + fa.toFixed(6) + "<br>";

    log.innerHTML +=
        "f(b) = " + fb.toFixed(6) + "<br><hr>";

    // Перевірка коренів на межах
    if (Math.abs(fa) < 1e-12) {
        root = left;
    } else if (Math.abs(fb) < 1e-12) {
        root = right;
    }

    // Перевірка зміни знака
    if (root === null && fa * fb > 0) {
        result.innerHTML =
            '<span class="error">' +
            'На заданому інтервалі немає зміни знака функції. ' +
            'Метод дихотомії не може знайти корінь.' +
            '</span>';
    }

    // Метод дихотомії
    else if (root === null) {

        while ((right - left) / 2 > eps &&
               iterations < 1000) {

            const middle = (left + right) / 2;
            const fm = f(middle);

            iterations++;

            log.innerHTML +=
                "Ітерація " + iterations +
                ": x = " + middle.toFixed(8) +
                ", f(x) = " + fm.toFixed(8) +
                "<br>";

            if (Math.abs(fm) < 1e-14) {
                left = middle;
                right = middle;
                break;
            }

            if (fa * fm < 0) {
                right = middle;
                fb = fm;
            } else {
                left = middle;
                fa = fm;
            }
        }

        if (iterations >= 1000) {
            result.innerHTML =
                '<span class="error">Перевищено кількість ітерацій.</span>';
        } else {
            root = (left + right) / 2;

            result.innerHTML =
                '<span class="success">Корінь знайдено!</span><br><br>' +
                "Наближений корінь: x = " +
                root.toFixed(8) + "<br>" +
                "Кількість ітерацій: " + iterations + "<br>" +
                "Значення функції: " + f(root).toFixed(10);
        }
    }

    // Якщо корінь знаходиться на межі
    else {
        result.innerHTML =
            '<span class="success">Корінь знайдено на межі інтервалу!</span><br><br>' +
            "Наближений корінь: x = " +
            root.toFixed(8);
    }

    // Аналітичне розв'язання
    const D = b * b - 4 * a * c;

    analytic.innerHTML =
        "Дискримінант D = " + D.toFixed(6) + "<br>";

    if (D > 0) {
        const x1 = (-b - Math.sqrt(D)) / (2 * a);
        const x2 = (-b + Math.sqrt(D)) / (2 * a);

        analytic.innerHTML +=
            "Перший корінь: x₁ = " + x1.toFixed(8) + "<br>" +
            "Другий корінь: x₂ = " + x2.toFixed(8) + "<br>";

        const inside = [x1, x2].filter(
            x => x >= Number(document.getElementById("left").value) &&
                 x <= Number(document.getElementById("right").value)
        );

        if (inside.length > 0) {
            analytic.innerHTML +=
                '<span class="success">Корінь на заданому інтервалі: ' +
                inside.map(x => x.toFixed(8)).join(", ") +
                '</span>';
        } else {
            analytic.innerHTML +=
                '<span class="error">Коренів на заданому інтервалі немає.</span>';
        }

    } else if (D === 0) {
        const x = -b / (2 * a);

        analytic.innerHTML +=
            "Один дійсний корінь: x = " + x.toFixed(8) + "<br>";

        analytic.innerHTML +=
            x >= Number(document.getElementById("left").value) &&
            x <= Number(document.getElementById("right").value)
            ? '<span class="success">Корінь належить інтервалу.</span>'
            : '<span class="error">Корінь не належить інтервалу.</span>';

    } else {
        analytic.innerHTML +=
            '<span class="error">Дійсних коренів немає.</span>';
    }

    // Перевірка результату
    if (root !== null) {
        log.innerHTML += "<hr>Результат: " + root.toFixed(8);
    } else {
        log.innerHTML +=
            "<hr>Пошук кореня методом дихотомії не виконано.";
    }
}

// Скидання параметрів
function resetData() {
    document.getElementById("a").value = -2;
    document.getElementById("b").value = 6;
    document.getElementById("c").value = 6;

    document.getElementById("left").value = 0;
    document.getElementById("right").value = 1;

    document.getElementById("eps").value = 0.0001;

    document.getElementById("result").innerHTML =
        "Введіть дані та натисніть кнопку «Знайти корінь».";

    document.getElementById("analytic").innerHTML =
        "Очікування обчислень...";

    document.getElementById("log").innerHTML =
        "Тут будуть відображатися результати ітерацій.";
}


