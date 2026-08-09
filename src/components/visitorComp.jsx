/**
 * In a visitor system,max of 2 visitors are allowed inside. The status of a visitor can be Inside, Waiting or Outside.
 * a) Outside - click a button to enter. id there is a vacancy inside, visitor can enter, otherwise is added to queue.
 * b) Inside - click a button to exit. If there is a queue, the next visitor is allowed inside.
 * Use 2 components - VisitorSystem, & Visitor.
 */

import React, { Component, useState } from "react";

class VisitorComp extends Component {
  state = {
  };

  visitButton = (status,index)=>{
    const {onVisit} = this.props;
    return (status === 'Inside') ? <button className="btn btn-danger py-1 m-0" onClick={()=>onVisit(index,'exit')}>Exit</button> : ( (status === 'Outside') ? <button className="btn btn-warning py-1 m-0" onClick={()=>onVisit(index,'enter')}>Enter</button> : "");
  }

  rowColor = (status)=>{
  return ((status == 'Inside') ? "bg-info" : ((status == 'Outside') ? "bg-dark" : "bg-secondary"))
  };
  render() {
    const {visitor,index} = this.props;
    const {id,name,status} = visitor;
    return <>
      <div className={"row border text-white "+ this.rowColor(status)}>
        <div className="col-3 py-3">{id}</div>
        <div className="col-3 py-3">{name}</div>
        <div className="col-3 py-3">{status}</div>
        <div className="col-3 py-3">{this.visitButton(status,index)}</div>
      </div>
    </>;
  }
}

export default VisitorComp;
