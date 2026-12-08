import React,{useState, useEffect, useRef, lazy} from "react";
function App() {



  const [products, useProducts]= useState([])
  const [cartArray, setCartArray]= useState([])

   
    useEffect(()=>{
        const FetchAPI = async ()=> {
          const url = './data.json';
          const api = await fetch(url);
          const responses = await api.json();
    useProducts(
      responses.map(product => ({
        ...product,
        quantity: 1
      }))
    );
     }
     FetchAPI()
        return()=>{
             clearInterval(FetchAPI)
        }
    },[])

  
    function addQuantity(index){

  useProducts(prev =>
    prev.map((product, i) =>
      i === index
        ? { ...product, quantity: product.quantity + 1 }
        : product
    )

  );
  setCartArray(prev =>
    prev.map(item =>
      item.name === products[index].name
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
      
  }
    function minusQuantity(index){      
              useProducts(prev =>
    prev.map((product, i) =>

      
      i === index
        ? {
            ...product,
            quantity: Math.max(1, product.quantity - 1)
          }
        : product
    )
  );
  setCartArray(prev =>
    prev.map(item =>
      item.name === products[index].name
        ? {
            ...item,
            quantity: Math.max(1, item.quantity - 1)
          }
        : item
    )
  );   
      
  }
  

    function addCart(index,e){

    e.target.closest('.products').classList.add('highlight')
    const cart = {
          name:products[index].name,
          image:products[index].image.desktop,
          price:products[index].price,
          quantity:products[index].quantity
          }
        setCartArray(s=> [...s, cart]);
      
  }
  const parentRef = useRef(null)
  function deleteBtn(index){

  setCartArray(
    cartArray.filter((_, i) => i !== index)
  );  

  const productIndex = products.findIndex(
    item => item.name === cartArray[index].name
  );
  const targetProduct = parentRef.current
  targetProduct.children[productIndex].classList.remove('highlight')

  useProducts(prev => 
    prev.map((item,i) =>
      i === productIndex
      ?{...item, quantity:1}
        :item
    )
  ) 
  

  }
  function confrimOrder(){
    const confirmedOrder = document.querySelector('#confirmedOrder')
    const overlay = document.querySelector('.overlay')

    confirmedOrder.style.display = 'flex'
    overlay.style.display = 'flex'
  }
  function reload (){
    location.reload()
  }
  return (
    <>
    <main> 

  <section className="desserts">
    <h1>Desserts</h1>
    <section className="product-list" ref={parentRef}>
    {products.map( (eachProduct, index)=> 
            <div className="products" key={index}>
        <figure className="product-image"><img src={eachProduct.image.desktop} alt=""/></figure>
        <button id="add-to-cart">
          <article className="unselected" onClick={(e)=>addCart(index,e)}>
            <figure><img src="../assets/images/icon-add-to-cart.svg" alt=""/></figure>
            <span>Add to Cart</span>
          </article>
          <article className="selected">
            <figure  onClick={()=>minusQuantity(index)} className="minus"><img src="../assets/images/icon-decrement-quantity.svg" alt=""/></figure>
            <p className="quantity">{eachProduct.quantity}</p>
            <figure onClick={()=>addQuantity(index)} className="plus"><img src="../assets/images/icon-increment-quantity.svg" alt=""/></figure>
          </article>
        </button>
        <div className="description">
          <p className="category">{eachProduct.category}</p>
          <p className="name">{eachProduct.name}</p>
          <p className="price">${eachProduct.price.toFixed(2)}</p>
        </div>
      </div>
    
    

    )}

    </section>
  </section>

  <aside className="cart">
    <h2>Your Cart ({cartArray.length})</h2>
    {cartArray.length === 0 ? (
    <section className="empty-cart">
      <figure className="empty-cart-image"><img src="../assets/images/illustration-empty-cart.svg" alt=""/></figure>
      <p>Your added item will appear here</p>
    </section>

    ):(<>
    <section className="contains-cart">      
       { cartArray.map((each, index) =>
      <article className="cartItem" key={index}>
        <span className="itemDes">
          <span className="itemName">{each.name}</span>
          <span className="priceList">
            <p className="itemQuantity">{each.quantity}x</p>
            <p className="itemPrice">@${each.price.toFixed(2)}</p>
            <p className="itemSum">${(each.price * each.quantity).toFixed(2)}</p>
          </span>
        </span>
        <button className="deleteBtn" onClick={()=>deleteBtn(index)}><img src="./assets/images/icon-remove-item.svg" alt="" /></button>
      </article>
        )}      
      <div className="orderTotal">
        <span>Order Total</span>
        <p className="totalPrice">${ cartArray.reduce((total, item)=>{
        return total + (item.price * item.quantity)
        },0).toFixed(2)
      }</p>
      </div>
      <span className="carbonNeutral">
        <figure><img src="./assets/images/icon-carbon-neutral.svg" alt="" /></figure>
        <p>This is a <span>carbon-neutral</span> delivery</p>
      </span>
      <button id="confirmOrder" onClick={confrimOrder}> Confirm Order</button>
    </section>
    </>)
    }
  </aside>

      <div className="overlay"></div>

  <aside id="confirmedOrder">
    <figure className="tick"><img src="./assets/images/icon-order-confirmed.svg" alt="" /></figure>
    <h1>Order Confirmed</h1>
    <p id="we">We hope you enjoyed your food!</p>
    <article className="color">
    {
      cartArray.map((eachArray, index)=>
      <div className="orderItem" key={index}>
        <figure className="orderImage"><img src={eachArray.image} alt="" /></figure>
        <article className="orderDes">
          <p className="orderName">{eachArray.name}</p>
          <p className="orderQuantity">
            <span className="quant">{eachArray.quantity}x</span>
            <span className="orderPrice">@${eachArray.price.toFixed(2)}</span>
          </p>
        </article>
        <span className="priceTotal">${(eachArray.price * eachArray.quantity).toFixed(2)}</span>
      </div>
      )
    }
    <article className="orderList">
      <aside className="orderTotalPrice">
        <p>Order Total</p>
        <p className="totalOrderPrice">
          ${cartArray.reduce((total, item)=>{
        return total + (item.price * item.quantity)
        },0).toFixed(2)}
        </p>
      </aside>
    </article>
    </article>
    <button id="newOrder" onClick={reload}>Start New Order</button>
  </aside>

</main>

    </>
 
)
}
export default App;