/**
 * Given an array of laptops
 *  a) on the left show options to filter the laptops
 *  b) on the right show the filtered list of laptops
 */

import { Component } from "react";
import laptops from "./laptopData.json";
import SidePanel from "./sidePanel";

class MainComponent extends Component {
    state = {
        laptops: [
            {
                "model": "AX4581",
                "brand": "Acer",
                "ram": "4GB",
                "hardDisk": "500GB",
                "processor": "i3",
                "rating": "3",
                "images": [
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "HP2501",
                "brand": "HP",
                "ram": "8GB",
                "hardDisk": "512GB SSD",
                "processor": "i5",
                "rating": "4",
                "images": [
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "DL3502",
                "brand": "Dell",
                "ram": "8GB",
                "hardDisk": "512GB SSD",
                "processor": "i5",
                "rating": "4",
                "images": [
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "LN4603",
                "brand": "Lenovo",
                "ram": "16GB",
                "hardDisk": "1TB SSD",
                "processor": "i7",
                "rating": "5",
                "images": [
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "AS5704",
                "brand": "Asus",
                "ram": "16GB",
                "hardDisk": "512GB SSD",
                "processor": "Ryzen 7",
                "rating": "5",
                "images": [
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "AC6805",
                "brand": "Apple",
                "ram": "8GB",
                "hardDisk": "256GB SSD",
                "processor": "M2",
                "rating": "5",
                "images": [
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "MS7906",
                "brand": "MSI",
                "ram": "16GB",
                "hardDisk": "1TB SSD",
                "processor": "i7",
                "rating": "5",
                "images": [
                    "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "AC8107",
                "brand": "Acer",
                "ram": "8GB",
                "hardDisk": "512GB SSD",
                "processor": "i5",
                "rating": "4",
                "images": [
                    "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642702909-dec73df255d7?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "HP9208",
                "brand": "HP",
                "ram": "4GB",
                "hardDisk": "500GB",
                "processor": "i3",
                "rating": "3",
                "images": [
                    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=360&h=240"
                ]
            },
            {
                "model": "DL1010",
                "brand": "Dell",
                "ram": "16GB",
                "hardDisk": "1TB SSD",
                "processor": "i7",
                "rating": "5",
                "images": [
                    "https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=360&h=240",
                    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=360&h=240"
                ]
            }
        ],
        laptopsData: laptops,
        selectedFilter: {
            brand: [],
            ram: [],
            processor: "",
            rating: ""
        }
    }

    filterOptions = (laptops) => {
        const filterOption = {
            brand: [],
            ram: [],
            processor: [],
            rating: []
        };
        laptops.forEach(laptop => {
            if (!filterOption.brand.includes(laptop.brand)) {
                filterOption.brand.push(laptop.brand);
            }
            if (!filterOption.ram.includes(laptop.ram)) {
                filterOption.ram.push(laptop.ram);
            }
            if (!filterOption.processor.includes(laptop.processor)) {
                filterOption.processor.push(laptop.processor);
            }
            if (!filterOption.rating.includes(laptop.rating)) {
                filterOption.rating.push(laptop.rating);
            }

        })
        return filterOption;
    }
    handleFilterUpdate = (filter) => {
        this.setState({ selectedFilter: filter });
    }

    getFilteredLaptops = (laptops, filter) => {
        const { brand, ram, processor, rating } = filter;

        let filterlaptops = [];
        filterlaptops = brand.length ? laptops.filter((laptop) => brand.includes(laptop.brand)) : laptops;
        filterlaptops = ram.length ? filterlaptops.filter((laptop) => ram.includes(laptop.ram)) : filterlaptops;
        filterlaptops = processor ? filterlaptops.filter((laptop) => processor === laptop.processor) : filterlaptops;
        filterlaptops = rating ? filterlaptops.filter((laptop) => rating === laptop.rating) : filterlaptops;
        return filterlaptops;
    }
    render() {

        const { laptops, laptopsData, selectedFilter } = this.state;
        let filterOptions = this.filterOptions(laptopsData);
        const filteredLaptops = this.getFilteredLaptops(laptopsData, selectedFilter);
        return (
            <div className="container m-3">
                <div className="row">
                    <div className="col-3 bg-light border">
                        <SidePanel filterOptions={filterOptions} selectedFilter={selectedFilter} updateFilter={this.handleFilterUpdate} />
                    </div>
                    <div className="col-9">
                        <div className="row bg-dark text-white text-center p-1">
                            <div className="col-2 border p-1">Model</div>
                            <div className="col-2 border p-1">Brand</div>
                            <div className="col-2 border p-1">Ram</div>
                            <div className="col-2 border p-1">Hard Disk</div>
                            <div className="col-2 border p-1">Processor</div>
                            <div className="col-2 border p-1">Rating</div>
                        </div>
                        {filteredLaptops.map((laptop, index) => {
                            const { model, brand, ram, hardDisk, processor, rating } = laptop;
                            return (
                                <div className="row text-center" key={index}>
                                    <div className="col-2 border p-1">{model}</div>
                                    <div className="col-2 border p-1">{brand}</div>
                                    <div className="col-2 border p-1">{ram}</div>
                                    <div className="col-2 border p-1">{hardDisk}</div>
                                    <div className="col-2 border p-1">{processor}</div>
                                    <div className="col-2 border p-1">{rating} <i className="fa fa-star text-warning" /> </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        )
    }
}
export default MainComponent;