// Error List (from given code):
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" missing "return", causing page reload so result disappears.
// Error 2 (grade.html, Line 18): Wrong script filename "grades.js". Should be "grade.js".
// Error 3 (grade.html, Line 19): Wrong function case "showtable()". Should be "showTable()".
// Error 4 (grade.js, Lines 2 & 3): Missing "=" assignment operators and mismatched bracket ")" in mark line.
// Error 5 (grade.js, Line 4): Used assignment "=" instead of comparison "===" in if (name = "").
// Error 6 (grade.js, Line 8): Typo "isNan(mark)". Should be "isNaN(mark)".
// Error 7 (grade.js, Line 13): Used "&&" instead of "||" in if (mark < 0 && mark > 100) (impossible condition).
// Error 8 (grade.js, Lines 23 & 26): Missing ")" on else if condition and missing "=" in grade = "F".
// Error 9 (grade.js, Lines 29 & 30): Typos "getElementByID", missing quotes around " got grade ", and "style.colour" (should be "style.color").
// Error 10 (grade.js, Line 31): "return true;" reloads the page on submit. Should be "return false;".
// Error 11 (grade.js, Line 36): Loop starts at i = 1 (skips grade A at index 0), and grades/ranges arrays are declared after the loop uses them.
// Error 12 (grade.js, Line 42): Typo ".innerHtml". Should be ".innerHTML".

// Validate inputs and compute grade
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Part 2: Empty mark check
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = parseInt(mark, 10);

    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;
    let resultEl = document.getElementById("result");

    // Determine grade and color
    if (mark >= 80) {
        grade = "A";
        resultEl.style.color = "green";
    } else if (mark >= 65) {
        grade = "B";
        resultEl.style.color = "green";
    } else if (mark >= 50) {
        grade = "C";
        resultEl.style.color = "orange";
    } else {
        grade = "F";
        resultEl.style.color = "red";
    }

    resultEl.innerHTML = name + " got grade " + grade;

    // Part 2: Display checked date and time
    document.getElementById("checkedDate").innerHTML = "Checked on: " + new Date();

    // Prevent form reload
    return false;
}

// Part 2: Generate random mark from 0 to 100
function randomMark() {
    let rand = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = rand;
}

// Display grade table showing all four grades (A, B, C, F)
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table><tr><th>Grade</th><th>Mark Range</th></tr>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHTML = tableHTML;
}