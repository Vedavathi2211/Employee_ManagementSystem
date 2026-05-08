let employees = JSON.parse(localStorage.getItem("employees")) || [];

displayEmployees();

function displayEmployees(){

  let container = document.getElementById("employeeContainer");

  container.innerHTML = "";

  for(let i=0; i<employees.length; i++){

    container.innerHTML += `

      <div class="card" onclick="showCompleteDetails(${i})">

        <h2>${employees[i].name}</h2>

        <p><strong>ID:</strong> ${employees[i].id}</p>

        <p><strong>Department:</strong> ${employees[i].department}</p>

        <p><strong>Status:</strong> ${employees[i].status}</p>

        <div class="card-buttons">

          <button class="update-btn" onclick="updateEmployee(${i}); event.stopPropagation();">
            Update
          </button>

          <button class="delete-btn" onclick="deleteEmployee(${i}); event.stopPropagation();">
            Delete
          </button>

        </div>

      </div>

    `;
  }
}

function showCompleteDetails(index){

  let emp = employees[index];

  let output = document.getElementById("output");

  output.innerHTML = `

    <h2>Complete Employee Details</h2>

    <p><strong>ID:</strong> ${emp.id}</p>

    <p><strong>Name:</strong> ${emp.name}</p>

    <p><strong>Department:</strong> ${emp.department}</p>

    <p><strong>Salary:</strong> ${emp.salary}</p>

    <p><strong>Skills:</strong> ${emp.skills}</p>

    <p><strong>City:</strong> ${emp.city}</p>

    <p><strong>State:</strong> ${emp.state}</p>

    <p><strong>Pincode:</strong> ${emp.pincode}</p>

    <p><strong>Email:</strong> ${emp.email}</p>

    <p><strong>Experience:</strong> ${emp.experience}</p>

    <p><strong>Role:</strong> ${emp.role}</p>

    <p><strong>Phone:</strong> ${emp.phone}</p>

    <p><strong>Status:</strong> ${emp.status}</p>

  `;
}

function updateEmployee(index){

  let newName = prompt("Enter New Name");

  let newDepartment = prompt("Enter New Department");

  let newSalary = prompt("Enter New Salary");

  let newStatus = prompt("Enter New Status");

  employees[index].name = newName;

  employees[index].department = newDepartment;

  employees[index].salary = newSalary;

  employees[index].status = newStatus;

  localStorage.setItem("employees", JSON.stringify(employees));

  displayEmployees();
}

function deleteEmployee(index){

  employees.splice(index,1);

  localStorage.setItem("employees", JSON.stringify(employees));

  displayEmployees();

  document.getElementById("output").innerHTML = "";
}

function showProperties(){

  let output = document.getElementById("output");

  let text = "<h2>Employee Properties</h2>";

  for(let key in employees[0]){

    text += `<p>${key}</p>`;
  }

  output.innerHTML = text;
}

function showValues(){

  let output = document.getElementById("output");

  let text = "<h2>Employee Values</h2>";

  for(let key in employees[0]){

    text += `<p>${employees[0][key]}</p>`;
  }

  output.innerHTML = text;
}

function showTable(){

  let output = document.getElementById("output");

  let table = `

    <h2>Key Value Table</h2>

    <table>

      <tr>
        <th>Key</th>
        <th>Value</th>
      </tr>

  `;

  for(let key in employees[0]){

    table += `

      <tr>
        <td>${key}</td>
        <td>${employees[0][key]}</td>
      </tr>

    `;
  }

  table += "</table>";

  output.innerHTML = table;
}