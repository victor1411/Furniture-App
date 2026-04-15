import { useContext } from 'react'
import { CartContext } from '../Context/CartContext'

const Cart = () => {
  const cartCtx = useContext(CartContext)

  const totalPrice = cartCtx.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const formattedTotalPrice = `$${totalPrice.toFixed(2)}`;

  return (
    <div className='bg-[#EFF2F1] py-12'>
      <div className='w-[80%] mx-auto'>
        <h1 className='text-4xl font-medium text-[#35322F] mb-8'>Cart</h1>
        {cartCtx.cartItems.length === 0 && <p className='text-[#87857D]'>Your cart is empty.</p>}
        {cartCtx.cartItems.length > 0 && (
          <div className='grid grid-cols-1 gap-1 justify-center text-center'>
              <div className='grid grid-cols-6 gap-1 pb-4'>
                  <div className='text-[#35322F] font-medium'>Image</div>
                  <div className='text-[#35322F] font-medium'>Product</div>
                  <div className='text-[#35322F] font-medium'>Price</div>
                  <div className='text-[#35322F] font-medium'>Quantity</div>
                  <div className='text-[#35322F] font-medium'>Total</div>
                  <div className='text-[#35322F] font-medium'>Remove</div>
                </div>
                <div className='w-[95%] mx-auto bg-[#212529] border-sm h-1 mt-5 item-center' />
            <div className='rounded-lg shadow-sm p-6'>

              {cartCtx.cartItems.map((item) => (
                <div key={item.id} className='grid grid-cols-6 gap-4 py-4 items-center'>
                  <div>
                  <img className='w-30 h-30 rounded-lg' src={item.image} alt={item.name} />
                  </div>
                  <div>
                    <h3 className='text-lg font-medium text-[#35322F]'>{item.name}</h3>
                  </div>
                  <div>
                    <p className='text-[#87857D]'>Price: ${item.price.toFixed(2)}</p>
                  </div>
                  <div className='flex items-center justify-center gap-2'>
                    <button
                      onClick={() => cartCtx.removeFromCart(item.id)}
                      className='text-black text-3xl px-3 py-1 rounded hover:bg-[#666766]'
                      >
                      -
                    </button>
                    <span className='font-medium bg-white w-17 h-14 rounded-lg flex items-center justify-center'>{item.quantity}</span>
                    <button
                      onClick={() => cartCtx.addToCart(item)}
                      className='text-black text-3xl px-3 py-1 rounded hover:bg-[#666766]'
                      >
                      +
                    </button>
                  </div>
                  <div>
                    <p className='text-[#87857D]'>Total: ${item.price.toFixed(2)}</p>
                  </div>
                  <div>
                    <button className='text-black text-2xl px-3 py-1 rounded hover:bg-[#666766] justify-center items-center'>
                      x
                    </button>
                  </div>
                </div>
              ))}
            </div>           
            <div className='mr-auto py-10'>
              <div className='flex gap-4 mt-6'>
              <button className='bg-[#2F2F2F] text-white px-6 py-2 rounded-full hover:bg-[#666766]'>
                Update Cart
              </button>
              <button className='bg-[#2F2F2F] text-white px-6 py-2 rounded-full hover:bg-[#666766]'>
                Continue Shopping
              </button>
              </div>
              <div className='mt-10'>
              <h5 className='font-medium text-3xl mr-auto'>Coupon</h5>
              <span className='text-[#6A6A6A] font-medium text-base'>Enter your coupon code if you have one.</span>
              </div>
              <div className='flex gap-4 mt-4'>
              <input type="text" placeholder="Coupon Code" className='w-78.5 h-13.75 border border-[#CBD5D1] py-3 px-4 rounded-lg'/>
              <button className='bg-[#2F2F2F] text-white px-6 py-2 rounded-4xl hover:bg-[#666766] w-43.75 h-22'>
                Apply Coupon
              </button>
              </div>
            </div>

            <div className='ml-auto -mt-60'>
              <h2 className='text-2xl font-medium text-[#35322F] mt-4'>CART TOTALS</h2>
              <h2 className='text-base font-medium text-[#35322F] mt-4'>Sub Total: {formattedTotalPrice}</h2>
              <h2 className='text-base font-medium text-[#35322F] mt-4'>Total: {formattedTotalPrice}</h2>
              <button className='bg-[#2F2F2F] text-white px-6 py-2 rounded-full hover:bg-[#666766] mt-4'>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart