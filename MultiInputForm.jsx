import React, { useState } from 'react'

let MultiInputForm = () => {
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    age: ""
  })

  let handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
  }

  let handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        /><br /><br />

        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        /><br /><br />

        <label>Age</label>
        <input
          name="age"
          type="text"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default MultiInputForm
