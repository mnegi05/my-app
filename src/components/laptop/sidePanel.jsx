import { Component } from "react";

class SidePanel extends Component {

    handleClear = () => {
        let selectedFilter = {
            brand: [],
            ram: [],
            processor: "",
            rating: ""
        }
        this.props.updateFilter(selectedFilter);
    }
    handleChange = (e) => {
        const { currentTarget: input } = e;
        let { name, value, type } = input;
        const s1 = { ...this.props };
        if (type === "checkbox") {
            let index = s1.selectedFilter[name].indexOf(value);
            if (index === -1) {
                s1.selectedFilter[name].push(value);
            }
            else {
                s1.selectedFilter[name].splice(index, 1);
            }
        }
        else {
            s1.selectedFilter[name] = value;
        }

        this.props.updateFilter(s1.selectedFilter);
    }
    render() {
        const { selectedFilter = {}, filterOptions = {} } = this.props;
        const { brand = [], ram = [], processor = [], rating = [] } = filterOptions;

        return <>
            <h2>Choose Filters</h2>
            <button className="btn btn-warning" onClick={this.handleClear}>Clear ALL</button>
            <div className="form-group mt-3">
                <label className="fw-bold">Brand</label> <br />
                {brand.map((b1, index) => {
                    return <div key={index}><input className="me-2" type="checkbox" name="brand" value={b1} checked={selectedFilter.brand.includes(b1) ? true : false} onChange={this.handleChange} /><label>{b1}</label><br /></div>
                })}
            </div>
            <div className="form-group mt-3">
                <label className="fw-bold">RAM</label> <br />
                {ram.map((r1, index) => {
                    return <div key={index}><input className="me-2" type="checkbox" name="ram" value={r1} checked={selectedFilter.ram.includes(r1) ? true : false} onChange={this.handleChange} /><label>{r1}</label><br /></div>
                })}
            </div>
            <div className="form-group mt-3">
                <label className="fw-bold">Processor</label> <br />
                {processor.map((p1, index) => {
                    return <div key={index}><input className="me-2" type="radio" name="processor" value={p1} checked={selectedFilter.processor === p1} onChange={this.handleChange} /><label>{p1}</label><br /></div>
                })}
            </div>
            <div className="form-group mt-3">
                <label className="fw-bold">Rating</label> <br />
                {rating.map((r1, index) => {
                    return <div key={index}><input className="me-2" type="radio" name="rating" value={r1} checked={selectedFilter.rating === r1} onChange={this.handleChange} /><label>{r1}</label><br /></div>
                })}
            </div>
        </>
    }
}
export default SidePanel;