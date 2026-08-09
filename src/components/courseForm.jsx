import { Component } from 'react';

class CourseForm extends Component {
    state = {
        course: this.props.course,
    }

    handleSubmit = () => {
        const { course } = this.state;
        this.props.onSubmit(course, this.props.editIndex);
    }

    handleChange = (e) => {
        let s = { ...this.state };
        s.course[e.target.name] = e.target.value;
        this.setState(s);
    }
    render() {
        const { course } = this.state;
        return <>
            <h2>Enter Course Details</h2>
            <div className="form-group">
                <label>Course Name</label>
                <input type="text" name="name" id="name" className="form-control" value={course.name} onChange={this.handleChange} />
            </div>
            <div className="form-group">
                <label>Faculty Name</label>
                <input type="text" name="facultyName" id="facultyName" className="form-control" value={course.facultyName} onChange={this.handleChange} />
            </div>
            <div className="form-group">
                <label>No of Lectures</label>
                <input type="number" name="noOfLectures" id="noOfLectures" className="form-control" value={course.noOfLectures} onChange={this.handleChange} />
            </div>
            <button className="btn btn-primary mt-3" onClick={this.handleSubmit}>Submit</button>

        </>
    }
}

export default CourseForm;