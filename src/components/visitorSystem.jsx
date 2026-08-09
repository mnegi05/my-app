/**
 * In a visitor system,max of 2 visitors are allowed inside. The status of a visitor can be Inside, Waiting or Outside.
 * a) Outside - click a button to enter. id there is a vacancy inside, visitor can enter, otherwise is added to queue.
 * b) Inside - click a button to exit. If there is a queue, the next visitor is allowed inside.
 * Use 2 components - VisitorSystem, & Visitor.
 */

import { Component } from "react";
import VisitorComp from "./visitorComp";

class VisitorSystem extends Component {
    state = {
        vistors: [
            { id: 847, name: "Jack", status: "Waiting" },
            { id: 192, name: "Emma", status: "Inside" },
            { id: 635, name: "Liam", status: "Outside" },
            { id: 478, name: "Olivia", status: "Waiting" },
            { id: 921, name: "Noah", status: "Inside" },
            { id: 356, name: "Sophia", status: "Outside" },
            { id: 704, name: "James", status: "Waiting" },
            { id: 283, name: "Ava", status: "Inside" },
            { id: 569, name: "Benjamin", status: "Outside" },
            { id: 148, name: "Mia", status: "Waiting" },
        ],
        queueList: [{ id: 847, name: 'Jack' }, { id: 478, name: "Olivia" }, { id: 704, name: "James" }, { id: 148, name: "Mia" }],
        insideLimit: 3,
    };

    handleVisitor = (index, type) => {
        debugger;
        const newState = { ...this.state };
        let s1 = newState.vistors[index];
        if (type == 'enter') {
            if (newState.insideLimit < 3) {
                s1.status = 'Inside';
                newState.insideLimit += 1;
            }
            else {
                s1.status = 'Waiting';
                newState.queueList.push({ id: s1.id, name: s1.name });
            }
        }
        else {
            s1.status = 'Outside';
            let q1 = newState.queueList.shift();
            if (q1?.id) {
                let s2 = newState.vistors.findIndex(vt => vt.id == q1.id);
                if (s2 > -1) newState.vistors[s2].status = 'Inside';
            }
            else {

                if (newState.insideLimit > -1)
                    newState.insideLimit = newState.insideLimit - 1;
            }

        }
        newState.vistors[index] = s1;
        this.setState(newState);
    }
    render() {
        const { vistors, queueList } = this.state;
        console.log("visitor : ", vistors);
        const currentStatus = vistors.reduce((acc, curr) => {
            switch (curr.status) {
                case 'Inside': acc.inside = acc.inside + 1; break;
                case 'Waiting': acc.queue = acc.queue + 1; break;
            }
            return acc;
        }, { inside: 0, queue: 0 })
        return <>
            <div className="container">
                <h2>Current Status : Inside = {currentStatus.inside} , In Queue = {currentStatus.queue} </h2>
                {vistors.map((vt, index) => (<VisitorComp visitor={vt} index={index} onVisit={this.handleVisitor} />))}

                <div className="mt-2">
                    <h3>Visitors in Queue </h3>
                    <ul>
                        {queueList.map(ql => (<li>{ql.name}</li>))}
                    </ul>
                </div>
            </div>
        </>;
    }
}

export default VisitorSystem;
