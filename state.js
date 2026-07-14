// Load saved students if available
const savedStudents = localStorage.getItem("edu_students");

export const state = {
    activeStudent: null,
    students: savedStudents ? JSON.parse(savedStudents) : [],
    teacherDetails: {
        school: '',
        class: ''
    }
};
