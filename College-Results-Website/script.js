const adminPage = document.getElementById("adminPage");
const studentPage = document.getElementById("studentPage");

// Get existing student data
let students = JSON.parse(
    localStorage.getItem("collegeStudents") || "{}"
);

// ADMIN: Submit marks
document.getElementById("marksForm").addEventListener(
    "submit", function(e) {

    e.preventDefault();

    const roll = document.getElementById("adminRoll").value.trim();
    const name = document.getElementById("studentName").value.trim();

    // Roll number must contain only numbers
    if (!/^[0-9]+$/.test(roll)) {
        alert("Enter numbers only in Roll Number!");
        return;
    }

    const marks = [
        Number(document.getElementById("m1").value),
        Number(document.getElementById("m2").value),
        Number(document.getElementById("m3").value),
        Number(document.getElementById("m4").value),
        Number(document.getElementById("m5").value)
    ];

    // Validate marks
    if (marks.some(mark =>
        !Number.isInteger(mark) || mark < 0 || mark > 100)) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    // Save student data
    students[roll] = {
        name: name,
        marks: marks
    };

    localStorage.setItem(
        "collegeStudents",
        JSON.stringify(students)
    );

    alert("Student Marks Submitted Successfully!");

    // Reset form
    this.reset();

    // Open student results page
    adminPage.classList.add("hidden");
    studentPage.classList.remove("hidden");
});

// STUDENT: Check results
document.getElementById("resultForm").addEventListener(
    "submit", function(e) {

    e.preventDefault();

    const roll = document.getElementById("searchRoll").value.trim();

    if (!/^[0-9]+$/.test(roll)) {
        alert("Please enter a valid numerical Roll Number!");
        return;
    }

    const student = students[roll];

    const display = document.getElementById("resultDisplay");

    if (!student) {
        display.innerHTML =
            "<h3 style='color:#ffb4b4'>Results Not Found!</h3>";
        return;
    }

    const subjects = [
        "Subject 1",
        "Subject 2",
        "Subject 3",
        "Subject 4",
        "Subject 5"
    ];

    const total = student.marks.reduce(
        (sum, mark) => sum + mark, 0
    );

    const percentage = total / 5;

    const passed = student.marks.every(mark => mark >= 35);

    let rows = "";

    student.marks.forEach((mark, index) => {
        rows += `
            <tr>
                <td>${subjects[index]}</td>
                <td>${mark}</td>
            </tr>
        `;
    });

    display.innerHTML = `
        <div class="marksheet">

            <h2>COLLEGE MARKS MEMO</h2>

            <p><b>Student Name:</b> ${escapeHTML(student.name)}</p>
            <p><b>Roll Number:</b> ${roll}</p>

            <table>
                <tr>
                    <th>Subject</th>
                    <th>Marks</th>
                </tr>
                ${rows}
            </table>

            <p class="total">Total Marks: ${total} / 500</p>
            <p class="total">Percentage: ${percentage.toFixed(2)}%</p>

            <h3 style="text-align:center; margin-top:12px;">
                Result: ${passed ? "PASS" : "FAIL"}
            </h3>

        </div>
    `;
});

// Safely display student name
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Back to admin page
document.getElementById("adminBack").addEventListener(
    "click", function() {

    studentPage.classList.add("hidden");
    adminPage.classList.remove("hidden");

    document.getElementById("resultForm").reset();
    document.getElementById("resultDisplay").innerHTML = "";
});

