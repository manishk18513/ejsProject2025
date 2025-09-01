const { closeDelimiter } = require('ejs');
const Student = require('../models/Student');
const cloudinary = require('cloudinary').v2;



async function addStudent(req, res) {
    try {
        // console.log(req.body, 'req.body')
        // console.log(req.file, "req.file...");
        let student = new Student(req.body);
        await student.save();
        let students = await Student.find({});
        res.render('studentlist', {
            students: students
        });
    } catch (err) {
        console.log(err);
    }
}



async function deleteStudent(req,res) {
    try{
        let studentId = req.params._id;
        //console.log(studentId, 'deleteStudent');
        await Student.deleteOne({_id: studentId});
        let students = await Student.find( {});
        res.render('welcomeadmin', {
            students: students
        })

    }catch(err){
        console.log(err);
    }
    
}

async function openEditPage(req, res) {
    try{
        let studentId = req.params._id;
        let student = await Student.findOne({_id:studentId});
        if(student){
            res.render('studenteditpage', {
                student: student
            })

        }else{
            res.render('/')
        }

    }catch(err){
        console.log(err);
        
    }
    
}

async function editStudent(req, res) {
    try{
        const studentId = req.params._id;
        console.log(studentId + "studentId");
        let student = await Student.findOne({ _id: studentId});
        if(student) {
           // console.log(req.body, "req.body");
            student.rollNo = req.body.rollNo;
            student.studentName = req.body.studentName;
            student.fatherName = req.body.fatherName;
            student.course = req.body.course;
            student.branch = req.body.branch;
            student.yearOfAdmisson = req.body.yearOfAdmisson;
            await student.save();
            let students = await Student.find({});
            res.render('welcomeadmin', {
                students : students
            })
        }else{
            res.end("Student not found...");
        }
    }catch(err){

    }
    
}
module.exports = {
    addStudent,
    deleteStudent,
    openEditPage,
    editStudent
}