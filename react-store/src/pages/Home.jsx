import { Link } from "react-router-dom"
import gymImage from "../../public/gym.jpg"
import "./Home.css"

export function Home() {
    return (
        <div className="hero">
            <h1>Welcome to Gym Supplement Store!</h1>
            <img src={gymImage} height={300} width={500}/>
            <Link to="/products">
                <button>
                    View All Products
                </button>
            </Link>

        </div>
    )
}