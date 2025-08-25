import React, { Component, type FormEvent } from 'react'
interface State{
    email: string;
}
export default class Ex1 extends Component<object, State> {
    constructor(props: object){
        super(props)
        this.state = {
            email: ""
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) =>{
        this.setState({email: event.target.value})
    }
    handleSubmit = (e: FormEvent) =>{
        e.preventDefault();
        console.log(this.state.email);
        
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Form</h3>
        <label htmlFor="email">Email</label>
        <br />
        <input type="email" name='email' onChange={this.handleChange}/>
        <button type='submit'>Submit</button>
      </form>
    )
  }
}
