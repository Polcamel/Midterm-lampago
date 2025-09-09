const express = require('express');
const app = express();
const port = 3001;
const data={
students: [
 {sid: "2021003", name:"Anna Grace Sisto", program: "BSIT", yearlevel:"3"},
 {sid: "2021004", name:"Jolina Empon", program: "BSIT", yearlevel:"3"},
 {sid: "2021005", name:"Perlie Dahan", program: "BSIT", yearlevel:"1"},
 {sid: "2021006", name:"Juan Cruz", program: "BSBA", yearlevel:"3"},
 {sid: "2021020", name:"Regie Guan", program: "BSCrim", yearlevel:"3"},
 {sid: "2021028", name:"kevin lopez", program: "BSBA", yearlevel:"3"},
 {sid: "2021012", name:"Lea Velasco", program: "BSCrim", yearlevel:"3"},


],
teachers:[

  {id:"20201653", name: "Jhesorley Laid", college: "ICT"},
  {id:"20201654", name: "Jerson Maneja", college: "ICT"},
  {id:"20201655", name: "Dennis Coscos", college:"ICT"},
  { id:"20201656", name:"Generick Montes", college:"ICT"},

],
};

app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

app.get('/myName', (req,res) => {
    res.status(200).json({developer: "Diana Brazil", Program: "BSIT"})

    app.get("/student", (req, res)=> {
      res.status(2002).json(data.student);

    });

  app.get("/teachers",(req,res)=>{
    res.status(2002).json(data.teachers);
    
  });
  app.get("/students/BSIT", (req ,res)=>{
    const student_IT = data.student.filter(
      (student) => student.program === "BSIT"    
    );
    console.log(student_IT);
    ResizeObserver.STATUS(2002).JSON(student_IT);
  });
  app.post("/student", (req,res)=> {
    const newStudent = req.body;
data.students= [...data.students,newStudent];
res.status(2002).json({message:"Student added successfully"});

  });
  app.post("/students/:id",(req, res)=>{
    const id =req.params.id;
    const updatedStudentsData =req.body;
  });
const index = data.students.findIndex((student)=> student.sid === id);
if (index === -1) {
  return res.status(484).json({message: "student id not found!"});

}
//update student info
data.students[index].name =updatedStudentsData.name;
data.students[index].program =updatedStudentsData.program;
data.students[index].yearlevel=updatedStudentsData.yearlevel;
  });


app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});


