import { useState } from "react";
import "./style/customer.css";

function Customers() {
  const [input, setInput] = useState({
    fname: "",
    mname: "",
    lname: "",
    phone: "",
    email: "",
    date: new Date().toISOString().split("T")[0],
    time: "",
    status: "",
  });
  const [data, setData] = useState(null);

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setData(input);
  };

  return (
    <>
      <fieldset>
        <legend>Customers Information</legend>{" "}
        <form onSubmit={handleSubmit}>
          {" "}
          <label for="">
            List of Order
            <input
              type="text"
              name="check"
              value={input.check}
              placeholder="Enter First Name"
              onChange={handleChange}
              disabled
            />
          </label>
          <br />
          <br />
          <label for="">
            First Name
            <input
              type="text"
              name="fname"
              value={input.fname}
              placeholder="Enter First Name"
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Middle Name
            <input
              type="text"
              name="mname"
              value={input.mname}
              placeholder="Enter Middle Name"
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Last Name
            <input
              type="text"
              name="lname"
              value={input.lname}
              placeholder="Enter Last Name"
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Phone Number
            <input
              type="number"
              name="phone"
              value={input.phone}
              placeholder="Enter your phone"
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Email Address
            <input
              type="email"
              name="email"
              value={input.email}
              placeholder="Enter your Email"
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Date
            <input
              type="date"
              name="date"
              value={input.date}
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Time
            <input
              type="time"
              name="time"
              value={input.time}
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          <label for="">
            Status
            <input
              type="text"
              name="status"
              value={input.status}
              onChange={handleChange}
            />
          </label>
          <br />
          <br />
          {/* <label for="">First Name<input type="" name="" placeholder=""/></label> */}
          <br />
          <br />
          <input type="submit" />
          <input type="reset" />
        </form>
      </fieldset>
      {data && (
        <div className="customer-details">
          <caption>
            <h2>Customer Details</h2>
          </caption>
          <table>
            <tr>
              <th>First Name:</th>

              <th>Middle Name:</th>

              <th>Last Name:</th>

              <th>Phone Name:</th>

              <th>Emsil Name:</th>

              <th>Date :</th>

              <th>Order Time:</th>

              <th>Order status:</th>
            </tr>
            <tr>
              <td> {data.fname}</td>
              <td> {data.mname}</td>
              <td> {data.lname}</td>
              <td> {data.phone}</td>
              <td> {data.email}</td>
              <td> {data.date}</td>
              <td>{data.time}</td>
              <td>{data.status}</td>
            </tr>
          </table>
        </div>
      )}
    </>
  );
}
export default Customers;
