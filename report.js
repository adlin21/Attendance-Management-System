let students = JSON.parse(localStorage.getItem("students")) || [];

let reportBox = document.getElementById("reportBox");

students.forEach(student=>{

    reportBox.innerHTML += `
        <div class="report-card">
            <h3>${student.name}</h3>
            <p>Status: ${student.status}</p>
            <p>Attendance: ${student.attendance}%</p>
        </div>
    `;
});