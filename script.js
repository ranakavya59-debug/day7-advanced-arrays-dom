let students = ["Kavya", "Rahul", "Priya", "Aman"];

let marks = [80, 45, 90, 60, 30];

document.getElementById("showBtn").onclick = function() {

    let result = "";

    students.forEach(function(student){

        result += student + "<br>";

    });

    document.getElementById("output").innerHTML = result;

};

document.getElementById("upperBtn").onclick = function() {

    let upperNames = students.map(function(student){

        return student.toUpperCase();

    });

    document.getElementById("output").innerHTML =
    upperNames.join("<br>");

};

document.getElementById("filterBtn").onclick = function() {

    let passed = marks.filter(function(mark){

        return mark >= 50;

    });

    document.getElementById("output").innerHTML =
    passed.join("<br>");

};

document.getElementById("totalBtn").onclick = function() {

    let total = marks.reduce(function(sum, mark){

        return sum + mark;

    }, 0);

    document.getElementById("output").innerHTML =
    "Total Marks = " + total;

};

document.getElementById("addBtn").onclick = function() {

    let name = document.getElementById("nameInput").value;

    students.push(name);

    let result = "";

    students.forEach(function(student){

        result += "<div class='student'>" + student + "</div>";

    });

    document.getElementById("output").innerHTML = result;

};

document.getElementById("colorBtn").onclick = function() {

    let colors = ["lightblue","lightgreen","lightyellow","lightpink"];

    let randomIndex = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[randomIndex];

};