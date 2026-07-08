const API_URL = "http://localhost:8080/employees";

let editing = false;

/*==================================
        PAGE LOAD
==================================*/

window.onload = function () {

    loadEmployees();

};

/*==================================
        LOAD ALL EMPLOYEES
==================================*/

function loadEmployees() {

    fetch(API_URL)

    .then(function(response) {

        return response.json();

    })

    .then(function(employees) {

        displayEmployees(employees);

    })

    .catch(function(error) {

        console.log(error);

        alert("Unable to connect to server.");

    });

}

/*==================================
        SAVE / UPDATE EMPLOYEE
==================================*/

function saveEmployee() {

    const id = document.getElementById("id").value;

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const mobile = document.getElementById("mobile").value;

    const department = document.getElementById("department").value;

    const designation = document.getElementById("designation").value;

    const salary = document.getElementById("salary").value;

    if (id == "" || name == "" || email == "" ||
        mobile == "" || department == "" ||
        designation == "" || salary == "") {

        alert("Please fill all fields.");

        return;

    }

    const employee = {

        id: parseInt(id),

        name: name,

        email: email,

        mobile: mobile,

        department: department,

        designation: designation,

        salary: parseFloat(salary)

    };

    let method = "POST";

    if (editing) {

        method = "PUT";

    }

    fetch(API_URL, {

        method: method,

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(employee)

    })

    .then(function(response) {

        return response.text();

    })

    .then(function(message) {

        alert(message);

        editing = false;

        clearForm();

        loadEmployees();

    })

    .catch(function(error) {

        console.log(error);

        alert("Operation Failed");

    });

}

/*==================================
        DISPLAY EMPLOYEES
==================================*/

function displayEmployees(employees) {

    let output = "";

    if (employees.length == 0) {

        output = "<h2>No Employees Found</h2>";

    }

    else {

        employees.forEach(function(emp) {

            output += `

            <div class="employee-card">

                <h2>${emp.name}</h2>

                <p><strong>ID :</strong> ${emp.id}</p>

                <p><strong>Email :</strong> ${emp.email}</p>

                <p><strong>Mobile :</strong> ${emp.mobile}</p>

                <p><strong>Department :</strong> ${emp.department}</p>

                <p><strong>Designation :</strong> ${emp.designation}</p>

                <p><strong>Salary :</strong> ₹${emp.salary}</p>

                <div class="buttons">

                    <button
                    onclick="editEmployee(${emp.id})">

                        Edit

                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteEmployee(${emp.id})">

                        Delete

                    </button>

                </div>

            </div>

            `;

        });

    }

    document.getElementById("employeeContainer").innerHTML = output;

}
/*==================================
        SEARCH EMPLOYEE
==================================*/

function searchEmployee() {

    const id = document.getElementById("searchId").value;

    if (id == "") {

        loadEmployees();

        return;

    }

    fetch(API_URL + "/" + id)

    .then(function(response) {

        if (!response.ok) {

            throw new Error("Employee Not Found");

        }

        return response.json();

    })

    .then(function(employee) {

        displayEmployees([employee]);

    })

    .catch(function(error) {

        alert("Employee Not Found");

        console.log(error);

    });

}

/*==================================
        EDIT EMPLOYEE
==================================*/

function editEmployee(id) {

    fetch(API_URL + "/" + id)

    .then(function(response) {

        return response.json();

    })

    .then(function(emp) {

        document.getElementById("id").value = emp.id;

        document.getElementById("name").value = emp.name;

        document.getElementById("email").value = emp.email;

        document.getElementById("mobile").value = emp.mobile;

        document.getElementById("department").value = emp.department;

        document.getElementById("designation").value = emp.designation;

        document.getElementById("salary").value = emp.salary;

        editing = true;

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    })

    .catch(function(error) {

        console.log(error);

    });

}

/*==================================
        DELETE EMPLOYEE
==================================*/

function deleteEmployee(id) {

    if (!confirm("Are you sure you want to delete this employee?")) {

        return;

    }

    fetch(API_URL + "/" + id, {

        method: "DELETE"

    })

    .then(function(response) {

        return response.text();

    })

    .then(function(message) {

        alert(message);

        loadEmployees();

    })

    .catch(function(error) {

        console.log(error);

    });

}

/*==================================
        CLEAR FORM
==================================*/

function clearForm() {

    document.getElementById("id").value = "";

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("mobile").value = "";

    document.getElementById("department").value = "";

    document.getElementById("designation").value = "";

    document.getElementById("salary").value = "";

    document.getElementById("searchId").value = "";

}