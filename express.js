const express = require("express");
const { v4: uuid } = require("uuid");
const studentDB = require("./studentDB.json");
const fs = require("fs");
const { log } = require("console");
const PORT = 3000;

// Instantiate your Express
const app = express();

//Use the Express body.parser
app.use(express.json());

//Use the Express body-parser
app.get("/", (req, res) => {
  res.send("Welcome to Festac Hub");
});

// const writeToDB = (content) => {
//   fs.writeFile("./studentDB.json", JSON.stringify(content), "utf-8", (error, data) => {
//     if (error) {
//       console.log("Error writing to file", data);
//     } else {
//       data;
//     }
//   });
// };

// or you can use function declaration
function writeToDB(content) {
  fs.writeFile("./studentDB.json", JSON.stringify(content, null, 2), "utf-8", (error, data) => {
    if (error) {
      console.log("Error writing to file", data);
    } else {
      data;
    }
  });
}

//Welcome Page Responces
app.post("/create-student", (req, res) => {
  const { name, isMarried, role, gender, age } = req.body;
  const student = {
    id: uuid(),
    name,
    age,
    gender,
    role,
    isMarried,
  };
  studentDB.push(student);
  //Invoke the Write to DB function
  writeToDB(studentDB);

  res.status(201).json({
    message: "Student created successfully",
    data: student,
  });
});

// app.get("/view-students", (req, res) => {
//   console.log(studentDB);

//   res.status(200).json({
//     message: "These are the students",
//     data: studentDB,
//   });
// });

app.get("/students", (req, res) => {
  //Check if the studentDB has any data
  if (studentDB.length > 0) {
    res.status(200).json({
      message: "These are all the student",
      data: studentDB,
    });
  } else {
    res.status(200).json({
      message: "No student available",
    });
  }
});

app.get("/student/:id", (req, res) => {
  const studentId = req.params.id;
  const student = studentDB.find((student) => student.id === studentId);
  //   const student = studentDB.find((student) => student.id === req.params.id);
  if (!student) {
    res.status(404).json({
      message: "Student Not found",
    });
  } else {
    res.status(200).json({
      message: "Student Found",
      data: student,
    });
  }
});

//Update a student
app.put("/student/:id", (req, res) => {
  //Extract the required field from the request body
  const { name, isMarried, role, gender, age } = req.body;
  //Get the student ID from the params
  const studentId = req.params.id;
  //Find the particular student by their ID
  const studentIndex = studentDB.findIndex((student) => student.id === studentId);
  console.log("StudentDB before updating", studentDB);
  //check if the student does exist
  if (studentIndex === -1) {
    res.status(404).json({
      message: "Student Not Found",
    });
  } else {
    //Update the student data if Exists
    const updateData = {
      name,
      age,
      role,
      gender,
      isMarried,
    };
    studentDB[studentIndex] = { ...studentDB[studentIndex], ...updateData };
    //Invoke the Write to DB function
    writeToDB(studentDB);
    console.log("StudentDB after updating", studentDB);
    res.status(200).json({
      message: "Student updated successfully",
      data: studentDB[studentIndex],
    });
  }
});

app.delete("/student/:id", (req, res) => {
  console.log("Student before deleting", studentDB);
  const studentId = req.params.id;
  const studentIndex = studentDB.findIndex((student) => student.id === studentId);
  if (studentIndex === -1) {
    res.status(404).json({
      message: "Student Not Found",
    });
  } else {
    studentDB.splice(studentIndex, 1);
    writeToDB(studentDB);
    console.log("StudentDB after deleting", studentDB);

    res.status(200).json({
      message: "Student deleted successfully",
    });
  }
});
app.use(express.json());

app.listen(PORT, () => {
  console.log(`server is runing on PORT: ${PORT}`);
});
