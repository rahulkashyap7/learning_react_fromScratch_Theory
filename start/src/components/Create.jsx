import { useState } from "react";

const Create = (props) => {
    const { users, setusers } = props;

    const [fullname, setFullname] = useState("");
    const [age, setage] = useState(5);

    const SubmitHandler = (e) => {
        e.preventDefault();
        const newUser = { fullname, age }
        console.log(newUser);
    }
    return <div>
        <h1>Register User</h1>
        <form onSubmit={SubmitHandler}>
            <input onChange={(e) => setFullname(e.target.value)} value={fullname} type="text" placeholder="Enter Full Name" />
            <input onChange={(e) => setage(e.target.value)} value={age} type="number" placeholder="Enter Age" />
            <button>Submit</button>
        </form>
    </div>;
};

export default Create