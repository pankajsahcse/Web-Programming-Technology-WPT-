
let employees = [
    { id: 1, name: "Pankaj", salary: 25000, dept: "IT" },
    { id: 2, name: "Rahul", salary: 30000, dept: "HR" },
    { id: 3, name: "Amit", salary: 35000, dept: "Finance" }
];

// Store Data
function storeData() {

    sessionStorage.setItem("emp", JSON.stringify(employees));

    document.getElementById("message").innerHTML = "Employee Data Stored Successfully!";

    document.getElementById("empTable").innerHTML = "";
}


// Retrieve Data
function retrieveData() {

    let data = sessionStorage.getItem("emp");

    if (data == null) {
        document.getElementById("message").innerHTML = "No Employee Data Found!";

        document.getElementById("empTable").innerHTML = "";
        return;
    }

    let empArray = JSON.parse(data);

    let table = "";

    empArray.forEach((emp) => {

        table += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.salary}</td>
                <td>${emp.dept}</td>
            </tr>
        `;
    });

    document.getElementById("empTable").innerHTML = table;

    document.getElementById("message").innerHTML = "Employee Data Retrieved Successfully!";
}


// Delete Data
function deleteData() {

    sessionStorage.removeItem("emp");

    document.getElementById("empTable").innerHTML = "";

    document.getElementById("message").innerHTML = "Employee Data Deleted Successfully!";
}
