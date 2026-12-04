alert("Welcome to JavaScript!");

let result = confirm("Are you sure you want to delete?");

if (result) {
    alert("Record Deleted Successfully!");
} else {
    alert("Deletion Cancelled!");
}

let name = prompt("Enter your name:");

alert("Welcome " + name);