import { useState, useEffect } from "react"
import ProductList from "./ProductList"
import Searchbar from "./Searchbar"
import Header from "./Header"
import { books } from "../assets/assets"
function Product() {

    const [data, setData] = useState([])
    const [searchItem,setSearchItem] = useState('')

    const handlesearchitem = (event)=>{
        setSearchItem(event.target.value)
    }


    const deka = books



    


    

return <div className="text-center mt-17"> 

<Header/>

<Searchbar serchitems={handlesearchitem}/>


    <h1 className="text-2xl lg:text-4xl font-bold text-cyan-700 mt-5 mb-10 lg:mb-20 text-center lg:text-center lg:mt-20">
  Available Books
</h1>


<div className="
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
  place-items-center
  gap-6 lg:gap-20
  mt-5
  px-4 lg:px-0
">

  {
    deka
      .filter((Product) => {
        return searchItem.toLowerCase() == ''
          ? Product
          : Product.name.toLowerCase().includes(searchItem.toLowerCase())
      })
      .map((item) => {
        return <ProductList items={item} key={item.id} />
      })
  }

</div>

        </div>
}
export default Product