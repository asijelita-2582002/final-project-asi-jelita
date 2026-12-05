"use strict";

// ===== Select all elements by id =====
const form = document.getElementById("gradeForm");
const studentNameInput = document.getElementById("studentName");
const nimInput = document.getElementById("nim");
const task1Input = document.getElementById("task1");
const task2Input = document.getElementById("task2");
const task3Input = document.getElementById("task3");
const report = document.getElementById("report");
const feedback = document.getElementById("feedback");
const historyList = document.getElementById("history");
const historyEmpty = document.getElementById("historyEmpty");

// ===== UNAI Grade Conversion Standard =====
// Pedoman Akademik UNAI 2023-2028, Section 8.1.5, page 56.
// Each row stores the minimum score; rows go from highest to lowest.
const GRADE_TABLE = [
    { min: 96, letter: "A",  point: 4.00 },
    { min: 90, letter: "A-", point: 3.67 },
    { min: 86, letter: "B+", point: 3.33 },
    { min: 80, letter: "B",  point: 3.00 },
    { min: 76, letter: "B-", point: 2.67 },
    { min: 70, letter: "C+", point: 2.33 },
    { min: 65, letter: "C",  point: 2.00 },
    { min: 60, letter: "C-", point: 1.67 },
    { min: 55, letter: "D+", point: 1.33 },
    { min: 50, letter: "D",  point: 1.00 },
    { min: 0,  letter: "F",  point: 0.00 }
];

function calculateAverage(score1, score2, score3) {
    return (score1 + score2 + score3) / 3;
}

function convertGrade(average) {
    const rounded = Math.round(average);
    const row = GRADE_TABLE.find(function (item) {
        return rounded >= item.min;
    });
    return { rounded: rounded, letter: row.letter, point: row.point };
}

function isValidScore(rawValue) {
    if (rawValue.trim() === "") {
        return false;
    }

    const score = Number(rawValue);
    return Number.isFinite(score) &&
        score >= 0 &&
        score <= 100;
}

function getErrorMessage(name, nim, raw1, raw2, raw3) {
    if (name === "") {
        return "Student name is required.";
    }
    if (!/^\d+$/.test(nim)) {
        return "NIM is required and must contain digits only.";
    }
    if (!isValidScore(raw1)) {
        return "Assignment 1 must be a number from 0 to 100.";
    }
    if (!isValidScore(raw2)) {
        return "Assignment 2 must be a number from 0 to 100.";
    }
    if (!isValidScore(raw3)) {
        return "Assignment 3 must be a number from 0 to 100.";
    }
    return "";
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.remove("text-green-700", "text-red-700");
    if (type === "success") {
        feedback.classList.add("text-green-700");
    } else if (type === "error") {
        feedback.classList.add("text-red-700");
    }
}

function showReport(name, nim, average, result) {
    document.getElementById("resultName").textContent = name;
    document.getElementById("resultNIM").textContent = nim;
    document.getElementById("resultRounded").textContent = result.rounded;
    document.getElementById("resultAverage").textContent = average.toFixed(2);
    document.getElementById("resultGrade").textContent = result.letter;
    document.getElementById("resultPoint").textContent = result.point.toFixed(2);
    report.classList.remove("hidden");
}

function addHistory(name, nim, scores, average, result) {
    const item = document.createElement("li");
    item.className = "py-2";
    item.textContent = name + " (" + nim + ") | Scores: " + scores.join(", ") +
        " | Average: " + average.toFixed(2) +
        " | Grade: " + result.letter + " (" + result.point.toFixed(2) + ")";
    historyList.prepend(item);
    historyEmpty.classList.add("hidden");
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = studentNameInput.value.trim();
    const nim = nimInput.value.trim();
    const raw1 = task1Input.value;
    const raw2 = task2Input.value;
    const raw3 = task3Input.value;

    const errorMessage = getErrorMessage(studentName, nim, raw1, raw2, raw3);
    if (errorMessage !== "") {
        showFeedback(errorMessage, "error");
        report.classList.add("hidden");
        return;
    }

    const scores = [Number(raw1), Number(raw2), Number(raw3)];
    const average = calculateAverage(scores[0], scores[1], scores[2]);
    const result = convertGrade(average);

    showReport(studentName, nim, average, result);
    addHistory(studentName, nim, scores, average, result);
    showFeedback("Calculation complete!", "success");
});

form.addEventListener("reset", function () {
    showFeedback("", "");
    report.classList.add("hidden");
});