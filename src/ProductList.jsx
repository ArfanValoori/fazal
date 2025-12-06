import React from 'react'

const ProductList = () => {
    const product = [
        {id:1, name:"Fazal" , price: 100 , category :"fazal",brand:"anwar" },
        {id:1, name:"ramshad" , price: 70 , category :"ramshad",brand:"raheem" },
        {id:1, name:"achal" , price: 105 , category :"achal",brand:"mathew" },
        {id:1, name:"arshed" , price: 120 , category :"arshed",brand:"anwar2" },
    ]
  return (
    <div>
      {product.map((a) => <li key={a.id}>{a.name}-{a.price}-{a.category}-{a.brand}</li>)}
    </div>
  )
}

export default ProductList
