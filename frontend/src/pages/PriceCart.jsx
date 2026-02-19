import { useSelector } from "react-redux"

function PriceCart() {

    const qty = useSelector((state)=> state.cart.totalquantity)
    const price = useSelector((state)=> state.cart.totalprice)




    return <div className="absolute right-0  mr-5 mt-10">

        <div className="flex justify-between w-75 border-b-2 border-black my-3">
            <h1>Total Quantity</h1>
            <h1>{qty}</h1>
        </div>

        <div className="flex justify-between w-75 border-b-2 border-black my-3">
            <h1>Total price</h1>
            <h1>${price}</h1>
        </div>

        <button className=" bg-cyan-700 text-white px-10 py-2 rounded-md my-4">Buy now</button>


    </div>
    
}  

export default PriceCart