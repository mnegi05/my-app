/**
 * Define a component whose state has the data for a quiz show.
 * a) Render the data of the player as a table.
 * b) Show the Leaderboard and Statistics - total questions, correct answers, incorrect answers
 * c) Show the data in a different not table format.
 */


import React, { Component } from "react";
class QuizComp extends Component {
  state = {
    players: [
      { name: "ABC", answered: 4, correct: 1 },
      { name: "CDE", answered: 3, correct: 4 },
      { name: "GHI", answered: 6, correct: 2 },
      { name: "MNO", answered: 5, correct: 5 },
      { name: "RST", answered: 8, correct: 7 },
    ],
    correctScore: 2,
    inCorrectScore: -1,
  };

  playerUpdatedScore = ({ players, correctScore, inCorrectScore }) => {
    players.map((p1) => {
      const { name, correct, answered } = p1;
      return (p1.score =
        correct * correctScore + (answered - correct) * inCorrectScore);
    });
    return players;
  };

  render() {
    const { players, correctScore, inCorrectScore } = this.state;
    let playerScore = this.playerUpdatedScore(this.state);
    let playersSorted = [...playerScore]
      .sort((p1, p2) => p2.score - p1.score)
      .slice(0, 3);
    let statics = playerScore.reduce((acc, curr) => {
      acc.total_questions = (acc.total_questions || 0) + curr.answered;
      acc.total_correct = (acc.total_correct || 0) + curr.correct;

      return acc;
    }, {});
    return (
      <div className="container p-2">
        <div>
          <h2>Quiz Data</h2>
          <div className="row bg-success text-white">
            <div className="col-3 border">Name</div>
            <div className="col-3 border">Answered</div>
            <div className="col-3 border">Corrected</div>
            <div className="col-3 border">Total Score</div>
          </div>
          {playerScore.map((p1) => {
            const { name, correct, answered, score } = p1;
            return (
              <>
                <div className="row">
                  <div className="col-3 border">{name}</div>
                  <div className="col-3 border">{answered}</div>
                  <div className="col-3 border">{correct}</div>
                  <div className="col-3 border">{score}</div>
                </div>
              </>
            );
          })}
        </div>
        <div className="row mt-5 border">
          <div className="col-6 border">
            <h2>Top 3 in Leaderboard</h2>
            {playersSorted.map((p1, index) => {
              return (
                <>
                  <div className="row">
                    <div className="col-3">
                      {index + 1}. {p1.name}
                    </div>
                  </div>
                </>
              );
            })}
          </div>
          <div className="col-6 border">
            <h2>Statistics</h2>
            Total Question : {statics.total_questions}
            <br />
            Total Correct : {statics.total_correct}
            <br />
            Total Incorrect : {statics.total_questions - statics.total_correct}
            <br />
          </div>
        </div>

        <div>
            <h2>Show in Non table</h2>

            <div className="row">
          {playerScore.map((p1) => {
            const { name, correct, answered, score } = p1;
            return (
              <>
                  <div className="col-4 bg-light border">
                    <b>{name}</b> <br />
                    Answered : {answered} <br />
                    Correct : {correct} <br />
                    Score : {score} <br />
                    </div>
              </>
            );
          })}
          </div>
        </div>
      </div>
    );
  }
}

export default QuizComp;
