
import React from "react";
import "./App.css";

import {
    UseStateExample,
    UseEffectExample,
    Parent,
    ChildrenExample,
    LoginForm
} from "./React Assignment/Assignment.jsx";

function App() {
    return (
        <div className="container">

            <h1>React Assignment</h1>

            <section>
                <h2>1. useState</h2>
                <UseStateExample />
            </section>

            <section>
                <h2>2. useEffect</h2>
                <UseEffectExample />
            </section>

            <section>
                <h2>3. Props</h2>
                <Parent />
            </section>

            <section>
                <h2>4. Children</h2>
                <ChildrenExample />
            </section>

            <section>
                <h2>5. Styling - Login Form</h2>
                <LoginForm />
            </section>

        </div>
    );
}

export default App;
