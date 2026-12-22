import React, { Component, useState } from "react";
import '../styles/App.css';

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            renderBall: false,
            posi : 0,
            ballPosition: { left: "0px" }
        };
        this.renderChoice = this.renderBallOrButton.bind(this)
        this.buttonClickHandler = this.buttonClickHandler.bind(this)
    };

    buttonClickHandler() {
        this.setState({ renderBall: true });
    }
    renderBallOrButton() {
		if (this.state.renderBall) {
		    return <div className="ball" style={this.state.ballPosition}></div>
		} else {
		    return <button className="start" onClick={this.buttonClickHandler}>Start</button>
		}
    }

    // bind ArrowRight keydown event
    componentDidMount() {
        this.handleKeyDown = (event) => {
            if (event.keyCode === 39 || event.key === "ArrowRight") {
                this.setState((prevState) => {
                    const newPos = prevState.posi + 5;
                    return {
                        posi: newPos,
                        ballPosition: { left: `${newPos}px` }
                    };
                });
            }
        };
        document.addEventListener("keydown", this.handleKeyDown);
    }

    componentWillUnmount() {
        document.removeEventListener("keydown", this.handleKeyDown);
    }

    render() {
        return (
            <div className="playground">
                {this.renderBallOrButton()}
            </div>
        )
    }
}


export default App;
