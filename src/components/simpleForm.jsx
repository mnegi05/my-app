/**
 * If the country is selected, show the dropdown button to select city.
 * Note the city dropdown should have cities based on chosen country
 * 
 * If passport is checked, show an input field to enter passport number
 */

import { Component } from "react";

class SimpleForm extends Component {
  state = {
    person: this.props.person,
  };

  handleChange = (e) => {
    const { currentTarget: input } = e;
    const s1 = { ...this.state };
    s1.person[input.name] = input.value;
    this.setState(s1);
  }

  handleSubmit = (e) => {

    e.preventDefault();
    // console.log("Form submitted",this.state.person);
    if (this.state.person.name.trim() === "" || this.state.person.age === "") {
      alert("Please fill in all fields");
      return;
    }
    this.props.onSubmit(this.state.person, this.props.editIndex);
    // Handle form submission logic here
  }

  render() {
    const { editIndex, onBack } = this.props
    const { person } = this.state;
    const { name, age } = person;
    return <>
      <div className="container">
        <h5>{editIndex > -1 ? "Edit" : "Add"} Person details</h5>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" className="form-control" id="name" name="name" value={name} onChange={this.handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input type="text" className="form-control" id="age" name="age" value={age} onChange={this.handleChange} />
        </div>
        <button className="btn btn-primary mt-3 me-3" onClick={this.handleSubmit}>{editIndex > -1 ? "Update" : "Submit"}</button>
        <button className="btn btn-secondary mt-3" onClick={() => onBack()}>Back</button>
      </div>
    </>;
  }
}

export default SimpleForm;
