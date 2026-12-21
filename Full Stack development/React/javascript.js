

const sampleStudents = [
    {
        id: 1,
        name: "Asha",
        subject: "Computer Science",
        mark: 92
    },
    {
        id: 2,
        name: "Ravi",
        subject: "Mathematics",
        mark: 84
    },
    {
        id: 3,
        name: "Priya",
        subject: "Physics",
        mark: 76
    }
];

let students = sampleStudents.map(student => ({ ...student }));

let nextId = 4;
function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}
function calculateAverage() {

    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark,
        0
    );

    return (total / students.length).toFixed(2);
}


// Function to find highest mark

function findHighestMark() {

    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}
function displayStudents(records) {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    records.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            getGrade(student.mark)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

    document.getElementById("emptyMessage").textContent =
        records.length === 0 ? "No student records found." : "";

}
function updateStatistics() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        calculateAverage();

    document.getElementById("highestMark").textContent =
        findHighestMark();

}
function refreshView() {

    const searchText = document
        .getElementById("searchInput")
        .value.trim().toLowerCase();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.subject.toLowerCase().includes(searchText)
        );

    });

    displayStudents(filteredStudents);

    updateStatistics();

}
document.getElementById("studentForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document
            .getElementById("studentName")
            .value.trim();

        const subject = document
            .getElementById("subject")
            .value.trim();

        const mark = Number(
            document.getElementById("mark").value
        );

        if (!name || !subject || !Number.isInteger(mark)
            || mark < 0 || mark > 100) {

            document.getElementById("message").textContent =
                "Enter valid student details and a whole-number mark from 0 to 100.";

            return;
        }
        const newStudent = {
            id: nextId++,
            name: name,
            subject: subject,
            mark: mark
        };
        students.push(newStudent);

        document.getElementById("studentForm").reset();

        document.getElementById("message").textContent =
            "Student added successfully!";

        refreshView();

    });
document.getElementById("searchInput")
    .addEventListener("input", function () {

        refreshView();

    });
function deleteStudent(id) {

    students = students.filter(student => {

        return student.id !== id;

    });

    refreshView();

    document.getElementById("message").textContent =
        "Student record deleted successfully.";

}
document.getElementById("exportBtn")
    .addEventListener("click", function () {

        const jsonText = JSON.stringify(students, null, 2);
        const blob = new Blob(
            [jsonText],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "student-records.json";

        link.click();

        URL.revokeObjectURL(url);

        document.getElementById("fileMessage").textContent =
            "JSON file exported successfully.";

    });
document.getElementById("importFile")
    .addEventListener("change", async function (event) {

        const file = event.target.files[0];

        if (!file) return;

        try {

            const text = await file.text();
            const records = JSON.parse(text);
            const validRecords = Array.isArray(records) &&
                records.every(student => {

                    return (
                        student !== null &&
                        typeof student === "object" &&
                        !Array.isArray(student) &&
                        Number.isSafeInteger(student.id) &&
                        student.id > 0 &&
                        typeof student.name === "string" &&
                        student.name.trim() !== "" &&
                        typeof student.subject === "string" &&
                        student.subject.trim() !== "" &&
                        Number.isInteger(student.mark) &&
                        student.mark >= 0 &&
                        student.mark <= 100
                    );

                });

            const uniqueIds = validRecords &&
                new Set(records.map(student => student.id)).size
                    === records.length;

            if (!validRecords || !uniqueIds) {

                throw new Error("Invalid student data.");

            }

            students = records.map(student => ({
                id: student.id,
                name: student.name.trim(),
                subject: student.subject.trim(),
                mark: student.mark
            }));

            nextId = students.length > 0
                ? Math.max(...students.map(s => s.id)) + 1
                : 1;

            refreshView();

            document.getElementById("fileMessage").textContent =
                "JSON file imported successfully!";

        }

        catch (error) {

            document.getElementById("fileMessage").textContent =
                "Invalid JSON file or student records. Import failed.";

        }

        finally {


            event.target.value = "";

        }

    });


document.getElementById("resetBtn")
    .addEventListener("click", function () {

        students = sampleStudents.map(student => ({ ...student }));

        nextId = 4;

        document.getElementById("studentForm").reset();

        document.getElementById("searchInput").value = "";

        document.getElementById("message").textContent =
            "Sample data restored.";

        document.getElementById("fileMessage").textContent = "";

        refreshView();

    });


refreshView();
