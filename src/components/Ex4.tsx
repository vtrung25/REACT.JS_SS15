import React, { Component, type FormEvent } from 'react'
interface State{
    progress: string;
    selectedProgress: string;
}
export default class Ex4 extends Component<object, State> {
    constructor(props: object){
        super(props)
        this.state = {
            progress: "",
            selectedProgress: ""
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({selectedProgress: event.target.value})
    }
    handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        this.setState({progress: this.state.selectedProgress})
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Tiến độ hoàn thành: {this.state.progress}%</h3>
        <br />
        <input type="range" onChange={this.handleChange} />
        <br />
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
