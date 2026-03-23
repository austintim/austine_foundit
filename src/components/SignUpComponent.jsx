import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"

const SignUpComponent = () => {

    let [username, updateUsername] = useState("")
    let [email, updateEmail] = useState("")
    let [phone, updatePhone] = useState("")
    let [password, updatePassword] = useState("")
    // Loading state variables
    let [loading, updateLoading] = useState("")
    let [success, updateSuccess] = useState("")
    let [error, updateError] = useState("")

    const handlesSubmit = async (e) => {
        // Prevent form from reloading page
        e.preventDefault();
        // Inform user that request is loading
        updateError("")
        updateSuccess("")
        updateLoading("Submitting data. Please wait...")
        // Confirm user data

        // Try send data to the server
        try {
            const user_data = new FormData()
            user_data.append("username", username)
            user_data.append("email", email)
            user_data.append("phone", phone)
            user_data.append("password", password)

            // Use Axios to send data to server

            const response = await axios.post("https://austintim.alwaysdata.net/api/signup", user_data)
            console.log(response)
            if (response.status === 200) {
                updateLoading("");
                updateSuccess(response.data.message);
                updateUsername("")
                updateEmail("")
                updatePhone("")
                updatePassword("")
            }
        } catch (error) {
            console.log(error)
            updateLoading("")
            updateError(error.message)

        }

    }

    return (
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h1>Sign Up</h1>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handlesSubmit}>
                    <input
                        type="text"
                        placeholder="Enter Username"
                        required
                        value={username}
                        className="form-control"
                        onChange={(e) => { updateUsername(e.target.value) }} />

                    <br />
                    <input
                        type="email"
                        placeholder="Enter Email"
                        required
                        value={email}
                        className="form-control"

                        onChange={(e) => { updateEmail(e.target.value) }} />

                    <br />
                    <input
                        type="number"
                        placeholder="Enter Phone Number"
                        required
                        value={phone}
                        className="form-control"
                        onChange={(e) => { updatePhone(e.target.value) }} />

                    <br />
                    <input
                        type="password"
                        placeholder="Enter Password"
                        required
                        value={password}
                        className="form-control"
                        onChange={(e) => { updatePassword(e.target.value) }} />
                    <br />

                    <button className="btn btn-dark text-warning" >
                        Sign Up
                    </button>
                    <br />
                    <Link to="/signin">Already have an account? Sign in.</Link>
                </form>
            </div>
        </div>
    )
}

export default SignUpComponent