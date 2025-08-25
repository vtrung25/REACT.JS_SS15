import React, { Component, type FormEvent } from 'react'
interface State{
    date: string,
    selectedDate: string
}
export default class Ex3 extends Component<object, State> {
    constructor(props: object){
        super(props)
        this.state = {
            date: "",
            selectedDate: ""
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) =>{
        this.setState({selectedDate: event.target.value})
    }
    handleSubmit = (e: FormEvent) =>{
        e.preventDefault();
        this.setState({date: this.state.selectedDate});
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label htmlFor="date">Ngày sinh:{this.state.date}</label>
        <br />
        <input type="date" name='date' onChange={this.handleChange}/>
        <br />
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
