import React, { Component } from "react";

class Clock extends Component {
  state = {
    time: new Date()
  };

  timerID: ReturnType<typeof setInterval> | undefined;

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    const { time } = this.state;
    return (
      <div>
        <h3>
          Thời gian hiện tại:{" "}
          {time.getHours()} : {time.getMinutes()} : {time.getSeconds()}
        </h3>
      </div>
    );
  }
}

export default Clock;
