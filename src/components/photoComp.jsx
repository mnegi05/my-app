/**
 * Photographs are displayed with Like and Dislike buttons below them. Also shown, is the count of likes and dislikes. If the user likes or dislikes a photo, it has a different background. The user can click any of the buttons, and the user's choice and the counts will be suitably updated.
 * Use 2 Components - PhotoPage & PhotoComp
 */

import React, {Component,useState } from 'react';
import CounterComp from './counterComp';

class PhotoComp extends Component {
    state = {
        
    }   

    bgColor = (options)=>{
        switch(options){
            case "like" : return "bg-success";
            case "dislike" : return "bg-warning";
            default : return "bg-light";
        }
    }

    render(){
        const {photo,index,onHandleOption} = this.props;  
        const {img,like,dislike,myOption} = photo;
        return (<>
            <div className={'col-4 text-center p-2 border '+this.bgColor(myOption)}>
                <img src={img} /> <br />
                
                <div className='m-2'>
                    
                <span className='p-2'><i className={
                    (myOption=='like' ? "fas" : 'far') + 
                    ' fa-thumbs-up'} onClick={()=>onHandleOption(index,'like')}> {like}</i>    
                </span> 
                <span className='p-2'>
                <i className={
                    (myOption=='dislike' ? "fas" : 'far') + 
                    ' fa-thumbs-down'} onClick={()=>onHandleOption(index,'dislike')}> {dislike}</i> <br /> </span>
                </div>
            </div>
        </>)
    }
}

export default PhotoComp;

