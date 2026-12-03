/*
 * Debugging Log - Errors Fixed from Original Files:
 * Error 1 (grade.html, Line 9): Added 'return' in onsubmit="return checkMark()" so the page does not reload.
 * Error 2 (grade.html, Line 17): Fixed function call casing from showtable() to showTable().
 * Error 3 (grade.html, Line 19): Fixed script src from "grades.js" to "grade.js".
 * Error 4 (grade.js, Lines 2-3): Added missing '=' operators and fixed mismatched bracket on ["mark"].
 * Error 5 (grade.js, Line 4): Changed assignment '=' to strict comparison '===' in name === "".
 * Error 6 (grade.js, Line 8): Fixed function name casing from isNan() to isNaN().
 * Error 7 (grade.js, Line 13): Changed '&&' to '||' in range check (mark < 0 || mark > 100).
 * Error 8 (grade.js, Lines 23-26): Added missing ')' in else if, capitalized "C", and added '=' in grade = "F".
 * Error 9 (grade.js, Lines 28-31): Fixed getElementById casing, quoted " got grade ", changed style.colour to style.color, and returned false.
 * Error 10 (grade.js, Lines 38-42): Changed loop start from i = 1 to i = 0, moved closing "</table>" outside loop, and fixed innerHTML casing.
 */

// Validates inputs, calculates grade, applies color, and displays timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check for empty mark (Part 2 Extension)
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check for non-numeric mark
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = parseFloat(markInput);

    // Check for out-of-range mark
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and set corresponding text color
    let grade;
    let color;

    if (mark >= 80) {
        grade = "A";
        color = "green";
    } else if (mark >= 65) {
        grade = "B";
        color = "green";
    } else if (mark >= 50) {
        grade = "C";
        color = "orange";
    } else {
        grade = "F";
        color = "red";
    }

    // Display result with dynamic color
    let resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = color;

    // Display date and time checked (Part 2 Extension)
    let timeEl = document.getElementById("checkedTime");
    timeEl.innerHTML = "Checked on: " + new Date();
    timeEl.style.color = color;

    // Prevent form submission from refreshing the page
    return false;
}

// Generates a random whole number from 0 to 100 and places it in the mark field
function generateRandomMark() {
    let randomMark = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomMark;
}

// Displays all four grade ranges in an HTML table
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}