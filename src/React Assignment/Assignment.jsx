
import React, { useState, useEffect } from "react";

// 1. useState
function UseStateExample() {
    const [message, setMessage] = useState("Hello");

    return (
        <div>
            <h3>{message}</h3>

            <button onClick={() => setMessage("Welcome")}>
                Click Me
            </button>
        </div>
    );
}

// 2. useEffect
function UseEffectExample() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        setMessage("Welcome Student");
    }, []);

    return <h3>{message}</h3>;
}

// 3. Props
function Child(props) {
    return (
        <div>
            <h3>Student Details</h3>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
        </div>
    );
}

function Parent() {
    return (
        <Child name="Premkumar" age={22} />
    );
}

// 4. Children
function Card({ children }) {
    return (
        <div className="card">
            {children}
        </div>
    );
}

function ChildrenExample() {
    return (
        <div>
            <Card>
                <h3>First Card</h3>
                <p>Welcome to React Learning</p>
            </Card>

            <Card>
                <h3>Second Card</h3>
                <p>React is a JavaScript Library</p>
            </Card>
        </div>
    );
}

// 5. Login Form
function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        alert("Login Successful!");
    }

    return (
        <form className="login-form" onSubmit={handleLogin}>

            <h2>Login Form</h2>

            <label>Username</label>

            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />

            <label>Password</label>

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <button type="submit">Login</button>

        </form>
    );
}

// Export components
export {
    UseStateExample,
    UseEffectExample,
    Parent,
    ChildrenExample,
    LoginForm
};
