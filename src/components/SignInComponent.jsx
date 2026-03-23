import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignInComponent = () => {
    let [email, updateEmail] = useState("")
    let [password, updatePassword] = useState("")

    // Loading state variables
    let [loading, updateLoading] = useState("")
    let [error, updateError] = useState("")
    let [success, updateSuccess] = useState("")

    // Using useNavigate hook to automatically re-route to home component

    let navigator = useNavigate()





    const handleSubmit = async (e) => {
        //prevent form from reloading
        e.preventDefault()


        // trying toTransport json to server thru axios
        // first inform the user that it is loading
        updateError("")
        updateSuccess("")
        updateLoading("Please wait...")

        try {
            // Making user input a json / Create form data
            const user_data = new FormData()
            user_data.append("email", email)
            user_data.append("password", password)
            // Get response from the server after sending data
            const response = await axios.post("https://austintim.alwaysdata.net/api/signin", user_data)
            if (response.data.user) {
                updateLoading("")
                updateSuccess(response.data.message)


                // To save user data after login

                localStorage.setItem("user", JSON.stringify(response.data.user))
                // Re-route to Homepage
                navigator("/")
            } else {
                updateError(response.data.message)
                updateLoading("")
            }
        } catch (error) {
            console.log(error)
            updateError(error.message)
            updateLoading("")
        }

    }
    return (
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h1>SignIn Component</h1>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="form-control"
                        onChange={(e) => { updateEmail(e.target.value) }}
                        value={email}
                        required /> <br />
                    <input
                        type="password"
                        placeholder="Enter Password"
                        className="form-control"
                        onChange={(e) => { updatePassword(e.target.value) }}
                        value={password}
                        required /> <br />
                    <button className="text-warning btn bg-dark" >Sign in</button><br />
                    <Link to="/api/signup">Don't have an account? Sign up!</Link>
                </form>
            </div>
        </div>
    );
}

export default SignInComponent;