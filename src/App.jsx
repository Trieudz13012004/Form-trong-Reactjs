import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { useFormState } from "react-dom";

function App() {
  const [username1, setUsername1] = useState("");
  const handleChange1 = (event) => {
    setUsername1(event.target.value);
  };

  const [user2, setUser2] = useState({
    email: "",
    password: "",
  });
  const [dataError, setDataError] = useState({
    email: "",
    password: "",
  });
  const handleChange2 = (event) => {
    const { name, value } = event.target;
    setUser2({
      ...user2,
      [name]: value,
    });
  };
  const handleSubmit2 = (event) => {
    event.preventDefault();

    let errors = {
      email: "",
      password: "",
    };

    errors = {
      email: user2.email.length ? "" : "Bắt buộc",
      password: user2.password.length ? "" : "Bắt buộc",
    };

    // Check password
    if (user2.password !== "" && user2.password.length < 8)
      errors = { ...errors, password: "Password phải có ít nhất 8 kí tự !!!" };

    // Check number bằng cách ép kiểu
    // if ((Number(dataForm.age)).toString() === "NaN") errors = { ...errors, age: "Age phải là số" }

    // Set data error
    setDataError(errors);

    // Các trường trong errors phải rỗng thì mới console.log
    if (!errors.password && !errors.email) console.log(user2);
  };

  const [user3, setUser3] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const handleChange3 = (e) => {
    const { name, value } = e.target;
    setUser3({
      ...user3,
      [name]: value,
    });
  };
  const handleSubmit3 = (e) => {
    e.preventDefault();
    console.log(user3);
  };

  const [user4, setUser4] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const [dataError4, setDataError4] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const handleChange4 = (e) => {
    const { name, value } = e.target;
    setUser4({
      ...user4,
      [name]: value,
    });
  };
  const handleSubmit4 = (e) => {
    e.preventDefault();
    let error = {
      username: "",
      email: "",
      password: "",
      confirmpassword: "",
    };

    error = {
      username: user4.username.length ? "" : "Name không được rỗng",
      email: user4.email.length ? "" : "Email không được rỗng",
      password: user4.password.length ? "" : "Password không được rỗng",
      confirmpassword: user4.confirmpassword.length ? "" : "Phải confirm password"
    };

    // Check password
    if (user4.password !== "" && user4.password.length < 6)
      error = {
        ...error,
        password: "Password must be at least 6 characters",
      };
    if (user4.confirmpassword !== "" && user4.password !== user4.confirmpassword)
      error = {
        ...error,
        confirmpassword: "Confirm password phải trùng password",
      };
    // Check number bằng cách ép kiểu
    // if ((Number(dataForm.age)).toString() === "NaN") errors = { ...errors, age: "Age phải là số" }

    // Set data error
    setDataError4(error);
    console.log(error);

    // Các trường trong errors phải rỗng thì mới console.log
    if (
      !error.username &&
      !error.email &&
      !error.password &&
      !error.confirmpassword
    )
      console.log(user4);
  };
  return (
    <>
      {/* Bài tập 1 */}
      <div style={{ display: "flex", gap: "10px" }}>
        <label htmlFor="">Nhập tên: </label>
        <input type="text" value={username1} onChange={handleChange1} />
      </div>
      <p>Xin chào: {username1}</p>
      <br />
      <br />
      {/* Bài tập 2 */}
      <form>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Email:</label>
          <input type="email" name="email" onChange={handleChange2} />
          {dataError.email && <p style={{ color: "red" }}>{dataError.email}</p>}
        </div>
        <br />
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Password:</label>
          <input type="password" name="password" onChange={handleChange2} />
          {dataError.password && (
            <p style={{ color: "red" }}>{dataError.password}</p>
          )}
        </div>
        <button onClick={handleSubmit2}>Login</button>
      </form>
      <br />
      <br />
      {/* Bài tập 3 */}
      <form action="post">
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Name:</label>
          <input type="text" name="username" onChange={handleChange3} />
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Email</label>
          <input type="email" name="email" onChange={handleChange3} />
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Password</label>
          <input type="password" name="password" onChange={handleChange3} />
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Confirm password</label>
          <input
            type="password"
            name="confirmpassword"
            onChange={handleChange3}
          />
        </div>
        <button onClick={handleSubmit3}>Submit</button>
      </form>
      <br />
      <br />
      {/* Bài tập 4 */}
      <form action="post">
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Name:</label>
          <input type="text" name="username" onChange={handleChange4}/>
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Email:</label>
          <input type="email" name="email" onChange={handleChange4}/>
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Password:</label>
          <input type="password" name="password" onChange={handleChange4}/>
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <label htmlFor="">Confirm Password:</label>
          <input type="password" name="confirmpassword" onChange={handleChange4}/>
        </div>
        <button onClick={handleSubmit4}>Submit</button>
      </form>
    </>
  );
}

export default App;
