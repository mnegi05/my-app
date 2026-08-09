/**
 * Create a person with the field name and age.
 * In the MainComponents,maintain an array of persons. Display the persons in a table with a button to add a new person.
 */
import { Component } from "react";
import SimpleForm from "./simpleForm";

class MainComponents extends Component {
  state = {
    persons: [
      { name: "John", age: 30 },
      { name: "Jane", age: 25 },
    ],
    viewList: true,
    editIndex: -1
  };

  handleSubmit = (person, index) => {
    const s1 = { ...this.state };
    if (index > -1) {
      s1.persons[index] = person;
    } else {
      s1.persons.push(person);
    }
    s1.editIndex = -1;
    s1.viewList = true;
    this.setState(s1);
  };

  render() {
    const { persons, viewList, editIndex } = this.state;
    let editPerson = editIndex > - 1 ? persons[editIndex] : { name: "", age: "" };
    // console.log("persons", viewList,editIndex);
    return (
      <>
        <div className="container mt-4">
          {persons.length > 0 && viewList ? (
            <>
              <div className="m-4">
                <h2 className="text-center">Show Persons List </h2>
                <div className="row">
                  <div className="col-4 bg-dark text-white">Name</div>
                  <div className="col-4 bg-dark text-white">Age</div>
                  <div className="col-4 bg-dark text-white"></div>
                </div>
                {persons.map((person, index) => (
                  <div key={index} className="row p-3">
                    <div className="col-4">{person.name}</div>
                    <div className="col-4">{person.age}</div>
                    <div className="col-4"> <button className="btn btn-secondary" onClick={() => this.setState({ editIndex: index, viewList: !this.state.viewList })}>Edit</button> </div>
                  </div>
                ))}
              </div>
              <button
                className="btn btn-primary"
                onClick={() =>
                  this.setState({ viewList: !this.state.viewList })
                }
              >
                Add Person
              </button>
            </>
          ) : (
            <>
              <SimpleForm
                person={editPerson} editIndex={editIndex}
                onSubmit={this.handleSubmit}
                onBack={() => this.setState({ viewList: !this.state.viewList })}
              />
            </>
          )}
        </div>
      </>
    );
  }
}

export default MainComponents;
