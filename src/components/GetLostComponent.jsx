import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GetLostComponent = () => {
    let [lost_items, setLost] = useState([])
    let [loading, setLoading] = useState("")
    let [error, setError] = useState("")

    // base url from images from server

    const img_url = "https://austintim.alwaysdata.net/static/images/"
    let navigator = useNavigate()

    // Create function to fetch lost_items from backend api

    const getLost = async () => {
        setError("")
        setLoading("Fetching Lost Items. Please wait...")

        try {
            const response = await axios.get("https://austintim.alwaysdata.net/api/get_lost")
            console.log(response)
            if (response.status === 200) {
                setLoading("")
                setLost(response.data)
            }
        } catch (error) {
            setLoading("")
            setError(error.message)

        }
    }

    useEffect(() => {
        getLost()
    }, [])

    return (
        <div className="row">
            <h3>Lost Items</h3>
            <h6 className="text-warning">{loading}</h6>
            <h6 className="text-danger">{error}</h6>
            {lost_items.map((lost_item) => (
                <div className="col-md-3 justify-content-center mb-4">
                    <div className="card shadow card-margin">
                        <img src={img_url + lost_item.item_image} alt="" className="product_img mt-4" />
                        <div className="card-body">
                            <h5 className="mt-2">{lost_item.item_name}</h5>
                            <p className="text-muted">{lost_item.item_description}</p>
                            <b className="text-warning">{lost_item.item_state}</b>
                            <br /><br />
                            <button onClick={() => { navigator("/makepayment", { state: { lost_item } }) }} className="btn btn-dark">View More</button>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default GetLostComponent;