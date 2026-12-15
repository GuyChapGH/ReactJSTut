export function Cart({cart, setCart}) {

    return (
        <>
        {cart.map((item) => {
            return (
                <>
                <h2>{item.title}</h2>
                <p>{item.desc}</p> 
                </>
        ) 
    })}
        </>

    )
}