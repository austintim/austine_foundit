import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GetFoundComponent = () => {
    let [found_items, setFoundItems] = useState([])
    let [loading, setLoading] = useState("")
    let [error, setError] = useState("")

    // base url from images from server

    const img_url = "https://austintim.alwaysdata.net/static/images/"
    let navigator = useNavigate()

    // Create function to fetch Found items from backend api

    const getFound = async () => {
        setError("")
        setLoading("Fetching Found Items. Please wait...")

        try {
            const response = await axios.get("https://austintim.alwaysdata.net/api/get_found")
            console.log(response)
            if (response.status === 200) {
                setLoading("")
                setFoundItems(response.data)
            }
        } catch (error) {
            setLoading("")
            setError(error.message)

        }
    }

    useEffect(() => {
        getFound()
    }, [])

    return (
        <div className="row">
            <h3>Found Items</h3>
            <h6 className="text-warning">{loading}</h6>
            <h6 className="text-danger">{error}</h6>
            {found_items.map((found_item) => (
                <div className="col-md-3 justify-content-center mb-4">
                    <div className="card shadow card-margin">
                        <img src={img_url + found_item.item_image} alt="" className="item_img mt-4" />
                        <div className="card-body">
                            <h5 className="mt-2">{found_item.item_name}</h5>
                            <p className="text-muted">{found_item.item_description}</p>
                            <b className="text-warning">{found_item.item_state}</b>
                            <br /><br />
                            <button onClick={() => { navigator("/makepayment", { state: { found_item } }) }} className="btn btn-dark">View More</button>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default GetFoundComponent;