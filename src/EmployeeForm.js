function submitEmployee(event) {

     event.preventDefault();

    let employees = localStorage.getItem("employees");

    if (employees == null) {
        employees = [];
    } else {
        employees = JSON.parse(employees);
    }

    let employee = {

        id: document.getElementById("id").value,
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        salary: document.getElementById("salary").value,
        skills: document.getElementById("skills").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,
        pincode: document.getElementById("pincode").value,
        email: document.getElementById("email").value,
        experience: document.getElementById("experience").value,
        role: document.getElementById("role").value,
        phone: document.getElementById("phone").value,
        status: document.getElementById("status").value

    };

    employees.push(employee);

    localStorage.setItem("employees", JSON.stringify(employees));

    window.location.href = "./EmployeeDetails.html";
}