let students = JSON.parse(localStorage.getItem("students")) || [];

const table = document.getElementById("studentTable");

function renderStudents(data = students){

    table.innerHTML = "";

    let present = 0;
    let absent = 0;
 

    data.forEach((student,index)=>{

        if(student.status === "Present"){
            present++;
        }
        else{
            absent++;
        }
           let prediction = "";

if(student.attendance > 85){
    prediction = "Excellent";
}
else if(student.attendance >= 60){
    prediction = "Average";
}
else{
    prediction = "Defaulter";
}

        table.innerHTML += `
        <tr>
            <td>${prediction}</td>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td class="${student.status === 'Present' ? 'present':'absent'}">
                ${student.status}
            </td>
            <td>${student.attendance}%</td>
            <td>
                <button onclick="toggle(${index})">
                    Toggle
                </button>

                <button onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

        if(student.attendance < 60){

    setTimeout(()=>{
        alert(student.name + " has low attendance!");
    },500);
}
    });

    document.getElementById("totalStudents").textContent = data.length;
    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;

    localStorage.setItem("students",JSON.stringify(students));
}

function toggle(index){

    if(students[index].status === "Present"){
        students[index].status = "Absent";
        students[index].attendance -= 10;
    }
    else{
        students[index].status = "Present";
        students[index].attendance += 10;
    }

    renderStudents();
}

function deleteStudent(index){

    students.splice(index,1);

    renderStudents();
}

// Search Feature
document.getElementById("search").addEventListener("keyup",function(){

    let value = this.value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(value)
    );

    renderStudents(filtered);
});


// Dark Mode
document.getElementById("darkBtn").addEventListener("click",()=>{

    document.body.classList.toggle("dark");
});

renderStudents();
