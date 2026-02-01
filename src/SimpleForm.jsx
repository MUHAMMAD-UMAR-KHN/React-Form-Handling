import React, { useState } from 'react'

const SimpleForm = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let handleClick = () => {
    console.log(name)
    console.log(email)
  }
  let handleSubmit = (e) => {
    e.preventDefault()
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />
        <label htmlFor="">Email</label>
        <input type="email" value={email} onChange={(e) =>  setEmail(e.target.value)} />
      </form>
      <button onClick={handleClick} type='submit'>submit</button>
    </>
  )
}

export default SimpleForm
