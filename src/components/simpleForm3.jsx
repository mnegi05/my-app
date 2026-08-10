/**
 * An app takes the details of a person and display them in a table. The details are entered in a form with 3 fields, name, age and country.
 * The details are entered using useState hook.
 *  a) When the submit button is clicked, validate the form. Name and age should not be empty and country should have been selected.
 * 
 *  b) If there are any errors, display them below the fields.
 * 
 *  c) Add more validate to the form 
 *      - Name should have atleast 5 characters.
 *      - Age should be between 21 and 75.
 *      - City should not be empty.
 *  Each field should display appropriate error message depending on the error.
 */



import { Component } from "react";

class SimpleForm3 extends Component {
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
        technologies: ['React', 'Angular', 'Vue', 'Node', 'Express', 'MongoDB'],
        errorMessage: {

        }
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
            s1.errorMessage.country = ""
            s1.person.city = "";
        }

        else {
            s1.person[input.name] = input.value;
            s1.errorMessage[input.name] = "";
        }
        // let err = this.validateField(input.name, input.value);
        // s1.errorMessage = { ...s1.errorMessage, ...err };
        this.setState(s1);
    }
    handleBlur = (e) => {
        const { currentTarget: input } = e;
        const s1 = { ...this.state };
        let err = this.validateField(input.name, input.value);
        s1.errorMessage = { ...s1.errorMessage, ...err };
        this.setState(s1);
    }

    validateField = (name, value) => {
        let err = {};
        switch (name) {
            case "name":
                if (!value) err[name] = "Name is required";
                else if (value.length < 5) err[name] = "Name must be atleast 5 characters";
                break;
            case "age":
                if (!value) err[name] = "Age is required";
                else if (value < 21 || value > 75) err[name] = "Age must be between 21 and 75";
                break;
            case "country":
                if (!value) err[name] = "Country is required";
                break;
            case "city":
                if (!value) err[name] = "City is required";
                break;
            case "gender":
                if (!value) err[name] = "Gender is required";
                break;
        }
        return err;
    }

    handleSubmit = (e) => {
        e.preventDefault();
        const errors = this.validateFields();
        if (this.isValid(errors)) {
            this.props.onSubmit(this.state.person, this.props.editIndex);
        }
        else {
            this.setState({ errorMessage: errors })
        }
        // Handle form submission logic here
    }

    isValid = (errors) => {
        let keys = Object.keys(errors);
        let count = keys.reduce((acc, curr) => (errors[curr] ? acc + 1 : acc), 0);
        return count === 0;
    }
    validateFields = () => {
        const { name, age, country, city, gender } = this.state.person;
        let err = { ...this.validateField("name", name), ...this.validateField("age", age), ...this.validateField("country", country), ...this.validateField("city", city), ...this.validateField("gender", gender) }
        return err;
    }

    render() {
        const { editIndex, onBack } = this.props
        const { person, countries, designations, technologies, errorMessage } = this.state;
        const { name, age, country, city, gender, passport, passport_number, license, license_number, designation, technology = [] } = person;
        return <>
            <div className="container">
                <h5>{editIndex > -1 ? "Edit" : "Add"} Person details</h5>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" className="form-control" id="name" name="name" value={name} onChange={this.handleChange} onBlur={this.handleBlur} />
                    {errorMessage.name && <p className="text-danger">{errorMessage.name}</p>}
                </div>
                <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input type="text" className="form-control" id="age" name="age" value={age} onChange={this.handleChange} onBlur={this.handleBlur} />
                    {errorMessage.age && <p className="text-danger">{errorMessage.age}</p>}
                </div>
                <div className="form-group">
                    <label htmlFor="country">Country</label>
                    <select className="form-control" value={country} onChange={this.handleChange} name="country" id="country" onBlur={this.handleBlur}>
                        <option value="">Select the Country</option>
                        {countries.map((country, index) => (
                            <option key={index} value={country}>{country}</option>
                        ))}
                    </select>
                    {errorMessage.country && <p className="text-danger">{errorMessage.country}</p>}
                </div>
                {country && <div>
                    <label htmlFor="city">City</label>
                    <select className="form-control" value={city} onChange={this.handleChange} name="city" id="city" onBlur={this.handleBlur}>
                        <option value="">Select the City</option>
                        {this.state.citiesByCountry[country].map((city, index) => (
                            <option key={index}>{city}</option>
                        ))}
                    </select>
                    {errorMessage.city && <p className="text-danger">{errorMessage.city}</p>}
                </div>}
                <div className="form-group mt-3">
                    <label htmlFor="gender">Gender</label>
                    <input className="form-check-input mx-3" type="radio" name="gender" value="Male" checked={gender === "Male"} onChange={this.handleChange} onBlur={this.handleBlur} /> Male
                    <input className="form-check-input mx-3" type="radio" name="gender" value="Female" checked={gender === "Female"} onChange={this.handleChange} onBlur={this.handleBlur} /> Female
                    {errorMessage.gender && <p className="text-danger">{errorMessage.gender}</p>}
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
                <button className="btn btn-primary mt-3 me-3" disabled={!this.isValid(errorMessage)} onClick={this.handleSubmit}>{editIndex > -1 ? "Update" : "Submit"}</button>
                <button className="btn btn-secondary mt-3" onClick={() => onBack()}>Back</button>
            </div>
        </>;
    }
}

export default SimpleForm3;
