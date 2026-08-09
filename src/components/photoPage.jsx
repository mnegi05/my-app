/**
 * Photographs are displayed with Like and Dislike buttons below them. Also shown, is the count of likes and dislikes. If the user likes or dislikes a photo, it has a different background. The user can click any of the buttons, and the user's choice and the counts will be suitably updated.
 * Use 2 Components - PhotoPage & PhotoComp
 */

import React, { Component, useState } from "react";
import PhotoComp from "./photoComp";

class PhotoPage extends Component {
  state = {
    photos800: [
      {
        img: "https://picsum.photos/seed/1/800/600",
        like: 8,
        dislike: 13,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/2/800/600",
        like: 15,
        dislike: 6,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/3/800/600",
        like: 21,
        dislike: 9,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/4/800/600",
        like: 12,
        dislike: 18,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/5/800/600",
        like: 34,
        dislike: 11,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/6/800/600",
        like: 19,
        dislike: 4,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/7/800/600",
        like: 27,
        dislike: 14,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/8/800/600",
        like: 41,
        dislike: 16,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/9/800/600",
        like: 13,
        dislike: 8,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/10/800/600",
        like: 29,
        dislike: 12,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/11/800/600",
        like: 17,
        dislike: 5,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/12/800/600",
        like: 9,
        dislike: 20,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/13/800/600",
        like: 38,
        dislike: 7,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/14/800/600",
        like: 22,
        dislike: 15,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/15/800/600",
        like: 44,
        dislike: 10,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/16/800/600",
        like: 16,
        dislike: 9,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/17/800/600",
        like: 30,
        dislike: 17,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/18/800/600",
        like: 11,
        dislike: 6,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/19/800/600",
        like: 25,
        dislike: 19,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/20/800/600",
        like: 36,
        dislike: 8,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/21/800/600",
        like: 14,
        dislike: 11,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/22/800/600",
        like: 48,
        dislike: 13,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/23/800/600",
        like: 23,
        dislike: 16,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/24/800/600",
        like: 31,
        dislike: 7,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/25/800/600",
        like: 20,
        dislike: 18,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/26/800/600",
        like: 39,
        dislike: 9,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/27/800/600",
        like: 26,
        dislike: 12,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/28/800/600",
        like: 18,
        dislike: 5,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/29/800/600",
        like: 45,
        dislike: 14,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/30/800/600",
        like: 32,
        dislike: 10,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/31/800/600",
        like: 24,
        dislike: 8,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/32/800/600",
        like: 40,
        dislike: 15,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/33/800/600",
        like: 10,
        dislike: 17,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/34/800/600",
        like: 28,
        dislike: 6,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/35/800/600",
        like: 35,
        dislike: 19,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/36/800/600",
        like: 43,
        dislike: 11,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/37/800/600",
        like: 12,
        dislike: 9,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/38/800/600",
        like: 37,
        dislike: 16,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/39/800/600",
        like: 19,
        dislike: 7,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/40/800/600",
        like: 46,
        dislike: 13,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/41/800/600",
        like: 27,
        dislike: 18,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/42/800/600",
        like: 33,
        dislike: 10,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/43/800/600",
        like: 15,
        dislike: 5,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/44/800/600",
        like: 42,
        dislike: 14,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/45/800/600",
        like: 29,
        dislike: 8,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/46/800/600",
        like: 18,
        dislike: 20,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/47/800/600",
        like: 47,
        dislike: 9,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/48/800/600",
        like: 21,
        dislike: 11,
        myOption: "like",
      },
      {
        img: "https://picsum.photos/seed/49/800/600",
        like: 38,
        dislike: 15,
        myOption: "dislike",
      },
      {
        img: "https://picsum.photos/seed/50/800/600",
        like: 26,
        dislike: 7,
        myOption: "like",
      },
    ],
    photos240: [
      { img: "https://picsum.photos/seed/1/240/160", like: 8, dislike: 13, myOption: "like" },
      { img: "https://picsum.photos/seed/2/240/160", like: 15, dislike: 6, myOption: "dislike" },
      { img: "https://picsum.photos/seed/3/240/160", like: 21, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/4/240/160", like: 12, dislike: 18, myOption: "dislike" },
      { img: "https://picsum.photos/seed/5/240/160", like: 34, dislike: 11, myOption: "like" },
      { img: "https://picsum.photos/seed/6/240/160", like: 19, dislike: 4, myOption: "like" },
      { img: "https://picsum.photos/seed/7/240/160", like: 27, dislike: 14, myOption: "dislike" },
      { img: "https://picsum.photos/seed/8/240/160", like: 41, dislike: 16, myOption: "like" },
      { img: "https://picsum.photos/seed/9/240/160", like: 13, dislike: 8, myOption: "dislike" },
      { img: "https://picsum.photos/seed/10/240/160", like: 29, dislike: 12, myOption: "like" },
      { img: "https://picsum.photos/seed/11/240/160", like: 17, dislike: 5, myOption: "like" },
      { img: "https://picsum.photos/seed/12/240/160", like: 9, dislike: 20, myOption: "dislike" },
      { img: "https://picsum.photos/seed/13/240/160", like: 38, dislike: 7, myOption: "like" },
      { img: "https://picsum.photos/seed/14/240/160", like: 22, dislike: 15, myOption: "dislike" },
      { img: "https://picsum.photos/seed/15/240/160", like: 44, dislike: 10, myOption: "like" },
      { img: "https://picsum.photos/seed/16/240/160", like: 16, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/17/240/160", like: 30, dislike: 17, myOption: "dislike" },
      { img: "https://picsum.photos/seed/18/240/160", like: 11, dislike: 6, myOption: "like" },
      { img: "https://picsum.photos/seed/19/240/160", like: 25, dislike: 19, myOption: "dislike" },
      { img: "https://picsum.photos/seed/20/240/160", like: 36, dislike: 8, myOption: "like" },
      { img: "https://picsum.photos/seed/21/240/160", like: 14, dislike: 11, myOption: "like" },
      { img: "https://picsum.photos/seed/22/240/160", like: 48, dislike: 13, myOption: "like" },
      { img: "https://picsum.photos/seed/23/240/160", like: 23, dislike: 16, myOption: "dislike" },
      { img: "https://picsum.photos/seed/24/240/160", like: 31, dislike: 7, myOption: "like" },
      { img: "https://picsum.photos/seed/25/240/160", like: 20, dislike: 18, myOption: "dislike" },
      { img: "https://picsum.photos/seed/26/240/160", like: 39, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/27/240/160", like: 26, dislike: 12, myOption: "like" },
      { img: "https://picsum.photos/seed/28/240/160", like: 18, dislike: 5, myOption: "dislike" },
      { img: "https://picsum.photos/seed/29/240/160", like: 45, dislike: 14, myOption: "like" },
      { img: "https://picsum.photos/seed/30/240/160", like: 32, dislike: 10, myOption: "dislike" },
      { img: "https://picsum.photos/seed/31/240/160", like: 24, dislike: 8, myOption: "like" },
      { img: "https://picsum.photos/seed/32/240/160", like: 40, dislike: 15, myOption: "like" },
      { img: "https://picsum.photos/seed/33/240/160", like: 10, dislike: 17, myOption: "dislike" },
      { img: "https://picsum.photos/seed/34/240/160", like: 28, dislike: 6, myOption: "like" },
      { img: "https://picsum.photos/seed/35/240/160", like: 35, dislike: 19, myOption: "dislike" },
      { img: "https://picsum.photos/seed/36/240/160", like: 43, dislike: 11, myOption: "like" },
      { img: "https://picsum.photos/seed/37/240/160", like: 12, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/38/240/160", like: 37, dislike: 16, myOption: "dislike" },
      { img: "https://picsum.photos/seed/39/240/160", like: 19, dislike: 7, myOption: "like" },
      { img: "https://picsum.photos/seed/40/240/160", like: 46, dislike: 13, myOption: "like" },
      { img: "https://picsum.photos/seed/41/240/160", like: 27, dislike: 18, myOption: "dislike" },
      { img: "https://picsum.photos/seed/42/240/160", like: 33, dislike: 10, myOption: "like" },
      { img: "https://picsum.photos/seed/43/240/160", like: 15, dislike: 5, myOption: "like" },
      { img: "https://picsum.photos/seed/44/240/160", like: 42, dislike: 14, myOption: "dislike" },
      { img: "https://picsum.photos/seed/45/240/160", like: 29, dislike: 8, myOption: "like" },
      { img: "https://picsum.photos/seed/46/240/160", like: 18, dislike: 20, myOption: "dislike" },
      { img: "https://picsum.photos/seed/47/240/160", like: 47, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/48/240/160", like: 21, dislike: 11, myOption: "like" },
      { img: "https://picsum.photos/seed/49/240/160", like: 38, dislike: 15, myOption: "dislike" },
      { img: "https://picsum.photos/seed/50/240/160", like: 26, dislike: 7, myOption: "like" }
    ],
    photo360: [
      { img: "https://picsum.photos/seed/101/360/240", like: 12, dislike: 5, myOption: "like" },
      { img: "https://picsum.photos/seed/102/360/240", like: 18, dislike: 9, myOption: "" },
      { img: "https://picsum.photos/seed/103/360/240", like: 25, dislike: 11, myOption: "dislike" },
      { img: "https://picsum.photos/seed/104/360/240", like: 9, dislike: 3, myOption: "like" },
      { img: "https://picsum.photos/seed/105/360/240", like: 31, dislike: 14, myOption: "" },
      { img: "https://picsum.photos/seed/106/360/240", like: 16, dislike: 8, myOption: "like" },
      { img: "https://picsum.photos/seed/107/360/240", like: 22, dislike: 17, myOption: "dislike" },
      { img: "https://picsum.photos/seed/108/360/240", like: 40, dislike: 10, myOption: "" },
      { img: "https://picsum.photos/seed/109/360/240", like: 14, dislike: 6, myOption: "like" },
      { img: "https://picsum.photos/seed/110/360/240", like: 29, dislike: 12, myOption: "dislike" },
      { img: "https://picsum.photos/seed/111/360/240", like: 35, dislike: 15, myOption: "" },
      { img: "https://picsum.photos/seed/112/360/240", like: 11, dislike: 4, myOption: "like" },
      { img: "https://picsum.photos/seed/113/360/240", like: 27, dislike: 18, myOption: "dislike" },
      { img: "https://picsum.photos/seed/114/360/240", like: 19, dislike: 9, myOption: "" },
      { img: "https://picsum.photos/seed/115/360/240", like: 44, dislike: 13, myOption: "like" },
      { img: "https://picsum.photos/seed/116/360/240", like: 17, dislike: 7, myOption: "" },
      { img: "https://picsum.photos/seed/117/360/240", like: 32, dislike: 20, myOption: "dislike" },
      { img: "https://picsum.photos/seed/118/360/240", like: 24, dislike: 11, myOption: "like" },
      { img: "https://picsum.photos/seed/119/360/240", like: 13, dislike: 5, myOption: "" },
      { img: "https://picsum.photos/seed/120/360/240", like: 37, dislike: 16, myOption: "like" },
      { img: "https://picsum.photos/seed/121/360/240", like: 21, dislike: 10, myOption: "dislike" },
      { img: "https://picsum.photos/seed/122/360/240", like: 15, dislike: 6, myOption: "" },
      { img: "https://picsum.photos/seed/123/360/240", like: 28, dislike: 12, myOption: "like" },
      { img: "https://picsum.photos/seed/124/360/240", like: 42, dislike: 19, myOption: "" },
      { img: "https://picsum.photos/seed/125/360/240", like: 20, dislike: 8, myOption: "dislike" },
      { img: "https://picsum.photos/seed/126/360/240", like: 34, dislike: 14, myOption: "like" },
      { img: "https://picsum.photos/seed/127/360/240", like: 26, dislike: 9, myOption: "" },
      { img: "https://picsum.photos/seed/128/360/240", like: 39, dislike: 17, myOption: "like" },
      { img: "https://picsum.photos/seed/129/360/240", like: 18, dislike: 7, myOption: "dislike" },
      { img: "https://picsum.photos/seed/130/360/240", like: 30, dislike: 11, myOption: "" },
      { img: "https://picsum.photos/seed/131/360/240", like: 23, dislike: 13, myOption: "like" },
      { img: "https://picsum.photos/seed/132/360/240", like: 46, dislike: 18, myOption: "" },
      { img: "https://picsum.photos/seed/133/360/240", like: 14, dislike: 5, myOption: "dislike" },
      { img: "https://picsum.photos/seed/134/360/240", like: 33, dislike: 12, myOption: "like" },
      { img: "https://picsum.photos/seed/135/360/240", like: 27, dislike: 10, myOption: "" },
      { img: "https://picsum.photos/seed/136/360/240", like: 41, dislike: 15, myOption: "like" },
      { img: "https://picsum.photos/seed/137/360/240", like: 19, dislike: 8, myOption: "" },
      { img: "https://picsum.photos/seed/138/360/240", like: 36, dislike: 14, myOption: "dislike" },
      { img: "https://picsum.photos/seed/139/360/240", like: 24, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/140/360/240", like: 17, dislike: 6, myOption: "" },
      { img: "https://picsum.photos/seed/141/360/240", like: 45, dislike: 20, myOption: "like" },
      { img: "https://picsum.photos/seed/142/360/240", like: 22, dislike: 11, myOption: "dislike" },
      { img: "https://picsum.photos/seed/143/360/240", like: 29, dislike: 13, myOption: "" },
      { img: "https://picsum.photos/seed/144/360/240", like: 38, dislike: 16, myOption: "like" },
      { img: "https://picsum.photos/seed/145/360/240", like: 16, dislike: 7, myOption: "" },
      { img: "https://picsum.photos/seed/146/360/240", like: 43, dislike: 19, myOption: "dislike" },
      { img: "https://picsum.photos/seed/147/360/240", like: 25, dislike: 10, myOption: "like" },
      { img: "https://picsum.photos/seed/148/360/240", like: 31, dislike: 12, myOption: "" },
      { img: "https://picsum.photos/seed/149/360/240", like: 20, dislike: 9, myOption: "like" },
      { img: "https://picsum.photos/seed/150/360/240", like: 48, dislike: 21, myOption: "" }
    ]
  };

  onHandleOption = (index, txt) => {
    const newState = { ...this.state };
    if (newState.photo360[index].myOption == "") {
      newState.photo360[index].myOption = txt;
      newState.photo360[index][txt] += 1;
    }
    else if (newState.photo360[index].myOption == txt) {
      newState.photo360[index].myOption = "";
      newState.photo360[index][txt] -= 1;
    }
    else {
      newState.photo360[index].myOption = txt;
      newState.photo360[index][txt] += 1;
      newState.photo360[index][txt == 'like' ? 'dislike' : 'like'] -= 1;
    }

    this.setState(newState);
  }

  render() {
    const { photos800, photos240, photo360 } = this.state;
    let myOptionCount = photo360.reduce((acc, curr) => {
      switch (curr.myOption) {
        case "like": acc.likes += 1; break;
        case "dislike": acc.dislikes += 1; break;
        default: break;
      }
      acc.count += 1;
      return acc;
    }, { likes: 0, dislikes: 0, count: 0 })

    return <>
      <div className="container">
        <h2>My choices : Likes= {myOptionCount.likes} and Dislikes={myOptionCount.dislikes}</h2>
        <div className="row">
          {photo360.map((pt, index) => (<PhotoComp photo={pt} index={index} onHandleOption={this.onHandleOption} />))}
        </div>
      </div>
    </>;
  }
}

export default PhotoPage;
