import { Link } from 'react-router-dom'


export function About() {
    return (
        <>
            <h1>About Page</h1>
            <h2>At Gym Supplements Store it is our goal to blah blah blah</h2>
            <h2>We were founded in 2017 and blah blah blah</h2>
            <h2>Enjoy all the products and be sure to contact us...</h2>
            <Link to="/contact">
            <button>
                Contact Us
            </button>
            </Link>

        </>
    )
}