/**
 * Create a course with the field name, faculty name, number of lectures.Display in a table with edit and delete button.
 * In a course, student enroll. Show the count of studemt in a table. When the count of student is clicked, show 
 *      - Details of the course
 *      - List of students
 *      - Add a new student functionality
 */

import { Component } from 'react';
import CourseForm from './courseForm';

class CourseComponent extends Component {
    state = {
        courses: [
            { name: "React", facultyName: "John", noOfLectures: 10, noOfStudents: 12 },
            { name: "Angular", facultyName: "Jane", noOfLectures: 12, noOfStudents: 16 }
        ],
        viewList: 0,
        editIndex: -1,
        viewCourseIndex: -1
    }
    handleSubmit = (course, index) => {
        const s = { ...this.state };
        if (index > -1) {
            s.courses[index] = course;
        }
        else {
            s.courses.push(course);
        }
        s.viewList = 0;
        s.editIndex = -1;
        this.setState(s);
    }

    handleDelete = (index) => {
        const s = { ...this.state };
        s.courses.splice(index, 1);
        this.setState(s);
    }
    handleViewEdit = (viewIndex, isEditIndex = -1, value = "") => {
        let s = { ...this.state };
        if (value == 'edit') {

            s.editIndex = isEditIndex > -1 ? isEditIndex : -1;
        }
        else if (value == 'course') {
            s.viewCourseIndex = isEditIndex;
        }
        s.viewList = viewIndex;

        this.setState(s);
    }
    viewSelection = () => {
        const { viewList } = this.state;
        switch (viewList) {
            case 0: return this.showCourseList();
            case 1: return this.showCourseForm();
            case 2: return this.showCourseDetails();
            default: return this.showCourseList();
        }
    }
    showCourseDetails = () => {
        const { courses, viewCourseIndex } = this.state;
        const course = courses[viewCourseIndex];
        const { name, facultyName, noOfLectures, noOfStudents } = course;
        return <>
            <h2>Show Course Details & List of Students</h2>
            <div>
                <div>Name : {name}</div>
                <div>Faculty : {facultyName}</div>
                <div>Number of Lectures : {course.noOfLectures}</div>
                <div>Number of Students : {course.noOfStudents}</div>
            </div>
            <div className='mt-3'>
                <button className='btn btn-warning me-2'>Add a Student</button>
                <button className='btn btn-secondary me-2' onClick={() => this.handleViewEdit(0)}>Back</button>
            </div>
            <button className='btn btn-info mt-4'>Show Student List</button>
        </>
    }
    showCourseList = () => {
        const { courses } = this.state;
        return (<div>
            <h2 className="text-center">Show Courses List </h2>
            <div className="row p-2 bg-dark text-white">
                <div className="col-3">Course Name</div>
                <div className="col-3">Faculty Name</div>
                <div className="col-2">No of Lectures</div>
                <div className="col-2">No of Students</div>
                <div className="col-2"></div>
            </div>
            {courses.map((course, index) => (
                <div key={index} className="row p-3">
                    <div className="col-3">{course.name}</div>
                    <div className="col-3">{course.facultyName}</div>
                    <div className="col-2">{course.noOfLectures}</div>
                    <div className="col-2" onClick={() => this.handleViewEdit(2, index, 'course')}>{course.noOfStudents}</div>
                    <div className="col-2">
                        <button className="btn btn-warning me-2" onClick={() => this.handleViewEdit(1, index, 'edit')}>Edit</button>
                        <button className="btn btn-danger" onClick={() => this.handleDelete(index)}>Delete</button>

                    </div>
                </div>
            ))}
            <button className="btn btn-primary mt-3" onClick={() => this.handleViewEdit(1, -1)}>Add Course</button>
        </div>)
    }
    showCourseForm = () => {
        const { editIndex, courses } = this.state;
        let course = editIndex > -1 ? courses[editIndex] : { name: "", facultyName: "", noOfLectures: 0 };

        return (<>
            <CourseForm course={course} onSubmit={this.handleSubmit} editIndex={editIndex} />
            <button className="btn btn-info mt-3 ms-3" onClick={() => this.handleViewEdit(0, -1)}>Back</button>
        </>)
    }
    render() {
        const { courses, viewList, editIndex } = this.state;
        let editCourse = editIndex > -1 ? courses[editIndex] : { name: "", facultyName: "", noOfLectures: 0 };
        return <>
            <div className="container mt-4">
                {this.viewSelection()}
            </div>
        </>
    }
}

export default CourseComponent;