import axios from "axios";
import { useState } from "react";

const AddLostComponent = () => {
    // Use state variables

    let [item_name, setItemName] = useState("")
    let [item_description, setItemDescription] = useState("")
    let [item_category, setItemCategory] = useState("")
    let [item_state, setItemState] = useState("")
    let [item_image, setItemImage] = useState("")

    // Loading state variables

    let [loading, setLoading] = useState("")
    let [success, setSuccess] = useState("")
    let [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        // loading before completing submit
        setLoading("Please wait...")
        setError("")
        setSuccess("")

        // Actually submitting the form
        try {
            const item_data = new FormData()
            item_data.append("item_name", item_name)
            item_data.append("item_description", item_description)
            item_data.append("item_category", item_category)
            item_data.append("item_state", item_state)
            item_data.append("item_image", item_image)

            const response = await axios.post("https://austintim.alwaysdata.net/api/add_lost", item_data)
            console.log(response)

            if (response.status === 200) {
                setError("")
                setLoading("")
                setSuccess(response.data.message)

            } else {
                setError("Item not added")
                setLoading("")
                setSuccess("")
            }
        } catch (error) {
            console.log(error.message)
            setError(error.message)
            setLoading("")

        }
    }


    return (
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h2>Add Lost Item</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-success">{success}</h5>
                <h5 className="text-danger">{error}</h5>
                <form onSubmit={handleSubmit} >
                    <input
                        type="text"
                        placeholder="Enter item Name"
                        className="form-control"
                        value={item_name}
                        onChange={(e) => {
                            setItemName(e.target.value)
                        }} />
                    <br />
                    <select
                        className="form-select"
                        value={item_state}
                        onChange={(e) => {
                            setItemState(e.target.value)
                        }}>

                        <option value="">Select Item State</option>
                        <option value="Lost">Lost</option>
                        <option value="Found">Found</option>

                    </select>

                    <br />
                   <select
                        className="form-select"
                        value={item_category}
                        onChange={(e) => {
                            setItemCategory(e.target.value)
                        }}>

                        <option value="">Select Item Category</option>
                        <option value="People">People</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Money">Money</option>
                        <option value="Accessories">Accessories</option>
                    </select>
                    <br />
                    <textarea
                        className="form-control"
                        rows="5"
                        placeholder="Enter item Description"
                        value={item_description}
                        onChange={(e) => {
                            setItemDescription(e.target.value)
                        }}lCompon
                    ></textarea> <br />
                    <label className="form-label" htmlFor="">Item image</label>
                    <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={(e) => {
                            setItemImage(e.target.files[0])
                        }} />
                    <br />
                    <button className="btn btn-outline-danger">Submit</button>
                </form>
            </div>
        </div>
    );
}

export default AddLostComponent;