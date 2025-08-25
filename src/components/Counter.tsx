import React, { Component } from "react";

interface CounterState {
  count: number;
}

class Counter extends Component<object, CounterState> {
  state: CounterState = {
    count: 0
  };

  timerID: ReturnType<typeof setInterval> | undefined;

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState((prevState) => ({
        count: (prevState.count + 1) % 11
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
      </div>
    );
  }
}

export default Counter;
