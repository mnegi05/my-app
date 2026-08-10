/**
 * If the country is selected, show the dropdown button to select city.
 * Note the city dropdown should have cities based on chosen country
 * 
 * If passport is checked, show an input field to enter passport number
 * 
 * Given an array of designations, show radio button to input the designation
 * 
 * Given an array of technologies, show checkboxes to input the technologies that the person is comfortable with.
 * 
 * Integrate the form with the main component. Main component shows a table  of persons with the functionality to edit and delete and a button to enter the details of the new person. 
 */

import { Component } from "react";

class SimpleForm2 extends Component {
  state = {
    person: this.props.person,
    countries: ["India", "UK", "US", "Canada"],
    citiesByCountry: {
      "India": ["New Delhi", "Mumbai", "Bangalore", "Kolkata"],
      "UK": ["Birmingham", "Bristol", "Manchester", "London"],
      "US": ["New York", "Los Angeles", "Chicago", "Houston"],
      "Canada": ["Toronto", "Vancouver", "Montreal", "Calgary"]
    },
    designations: ['Employee', 'Manager', 'Developer', 'Architect', 'Analyst', 'Senior Developer'],
    technologies: ['React', 'Angular', 'Vue', 'Node', 'Express', 'MongoDB']
  };

  handleChange = (e) => {
    const { currentTarget: input } = e;
    const s1 = { ...this.state };
    if (input.type === 'checkbox' && input.name === 'technology') {
      const tech1 = s1.person.technology || [];
      if (input.checked) {
        tech1.push(input.value);
      } else {
        const index = tech1.indexOf(input.value);
        if (index > -1) {
          tech1.splice(index, 1);
        }
      }
      s1.person.technology = tech1;
    }
    else if (input.type === 'checkbox') {
      s1.person[input.name] = input.checked;
      s1.person[input.name + "_number"] = "";
    }
    else if (input.name === "country") {
      s1.person.country = input.value;
      s1.person.city = "";
    }

    else {
      s1.person[input.name] = input.value;
    }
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
    const { person, countries, designations, technologies } = this.state;
    const { name, age, country, city, gender, passport, passport_number, license, license_number, designation, technology = [] } = person;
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
        <div className="form-group">
          <label htmlFor="country">Country</label>
          <select className="form-control" value={country} onChange={this.handleChange} name="country" id="country">
            <option>Select the Country</option>
            {countries.map((country, index) => (
              <option key={index}>{country}</option>
            ))}
          </select>
        </div>
        {country && <div>
          <label htmlFor="city">City</label>
          <select className="form-control" value={city} onChange={this.handleChange} name="city" id="city">
            <option>Select the City</option>
            {this.state.citiesByCountry[country].map((city, index) => (
              <option key={index}>{city}</option>
            ))}
          </select>
        </div>}
        <div className="form-group mt-3">
          <label htmlFor="gender">Gender</label>
          <input className="form-check-input mx-3" type="radio" name="gender" value="Male" checked={gender === "Male"} onChange={this.handleChange} /> Male
          <input className="form-check-input mx-3" type="radio" name="gender" value="Female" checked={gender === "Female"} onChange={this.handleChange} /> Female
        </div> <br />
        <div>
          <label className="fw-bold" htmlFor="">Other Details : </label>
        </div>
        <div className="form-group">
          <input className="form-check-input mx-3" type="checkbox" name="passport" value={passport} checked={passport ? true : false} onChange={this.handleChange} /> Passport
          {passport && <input type="text" name="passport_number" value={passport_number} onChange={this.handleChange} placeholder="Passport Number" className="form-control m-2" />}
        </div>
        <div className="form-group">
          <input className="form-check-input mx-3" type="checkbox" name="license" value={license} checked={license ? true : false} onChange={this.handleChange} /> Driving License
          {license && <input type="text" name="license_number" value={license_number} onChange={this.handleChange} placeholder="License Number" className="form-control m-2" />}
        </div>
        <div className="form-group">
          <label className="me-2 fw-bold">Designation : </label>
          {designations.map((d1, index) => (
            <div className="form-check-inline mt-2" key={index}>
              <input type="radio" name="designation" value={d1} checked={designation === d1} onChange={this.handleChange} /> {d1}
            </div>
          ))}
        </div>
        <div className="form-group">
          <label className="me-2 fw-bold">Technologies : </label>
          {technologies.map((tech1, index) => (
            <div className="form-check-inline mt-2" key={index}>
              <input type="checkbox" name="technology" value={tech1} checked={technology.includes(tech1)} onChange={this.handleChange} /> {tech1}
            </div>
          ))}
        </div>
        <button className="btn btn-primary mt-3 me-3" onClick={this.handleSubmit}>{editIndex > -1 ? "Update" : "Submit"}</button>
        <button className="btn btn-secondary mt-3" onClick={() => onBack()}>Back</button>
      </div>
    </>;
  }
}

export default SimpleForm2;
