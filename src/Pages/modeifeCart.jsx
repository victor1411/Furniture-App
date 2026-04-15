import { useContext } from 'react'
import { CartContext } from '../Context/CartContext'

const Cart = () => {
  const cartCtx = useContext(CartContext)

  const totalPrice = cartCtx.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const formattedTotalPrice = `$${totalPrice.toFixed(2)}`;

  return (
    <div className='bg-[#EFF2F1] py-12'>
      <div className='w-[80%] mx-auto'>
        <h1 className='text-4xl font-medium text-[#35322F] mb-8'>Shopping Cart</h1>
        
        {cartCtx.cartItems.length === 0 && (
          <p className='text-[#87857D] text-center py-12'>Your cart is empty.</p>
        )}
        
        {cartCtx.cartItems.length > 0 && (
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Cart Items Section */}
            <div className='lg:col-span-2'>
              <div className='rounded-lg shadow-sm p-6'>
                {/* Header Row */}
                <div className='grid grid-cols-5 gap-4 pb-4'>
                  <div className='text-[#35322F] font-medium'>Image</div>
                  <div className='text-[#35322F] font-medium'>Product</div>
                  <div className='text-[#35322F] font-medium'>Price</div>
                  <div className='text-[#35322F] font-medium'>Quantity</div>
                  <div className='text-[#35322F] font-medium text-center'>Total</div>
                </div>

                {/* Cart Items */}
                {cartCtx.cartItems.map((item) => (
                  <div key={item.id} className='grid grid-cols-5 gap-4 py-4 items-center'>
                    <div>
                      <img className='w-20 h-20 object-cover rounded-lg' src={item.image} alt={item.name} />
                    </div>
                    <div>
                      <h3 className='text-[#35322F] font-medium'>{item.name}</h3>
                    </div>
                    <div>
                      <p className='text-[#87857D]'>${item.price.toFixed(2)}</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <button
                        onClick={() => cartCtx.removeFromCart(item.id)}
                        className='bg-[#EFF2F1] text-[#2F2F2F] w-8 h-8 rounded flex items-center justify-center hover:bg-[#DDE5E2]'
                      >
                        -
                      </button>
                      <span className='font-medium w-8 text-center'>{item.quantity}</span>
                      <button
                        onClick={() => cartCtx.addToCart(item)}
                        className='bg-[#EFF2F1] text-[#2F2F2F] w-8 h-8 rounded flex items-center justify-center hover:bg-[#DDE5E2]'
                      >
                        +
                      </button>
                    </div>
                    <div className='text-center'>
                      <p className='text-[#35322F] font-medium'>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className='flex gap-4 mt-6'>
                <button className='bg-[#2F2F2F] text-white px-6 py-3 rounded-full hover:bg-[#666766] font-medium'>
                  Update Cart
                </button>
                <button className='border-2 border-[#2F2F2F] text-[#2F2F2F] px-6 py-3 rounded-full hover:bg-[#EFF2F1] font-medium'>
                  Continue Shopping
                </button>
              </div>

              {/* Coupon Section */}
              <div className='mt-8 rounded-lg shadow-sm p-6'>
                <h5 className='font-medium text-xl text-[#35322F] mb-2'>Coupon Code</h5>
                <p className='text-[#87857D] font-medium text-sm mb-4'>Enter your coupon code if you have one.</p>
                <div className='flex gap-4'>
                  <input type="text" placeholder="Coupon Code" className='flex-1 border border-[#CBD5D1] px-4 py-3 rounded-lg focus:outline-none focus:border-[#2F2F2F]'/>
                  <button className='bg-[#2F2F2F] text-white px-6 py-3 rounded-full hover:bg-[#666766] font-medium'>
                    Apply Coupon
                  </button>
                </div>
              </div>
            </div>

            {/* Cart Totals Section */}
            <div className='lg:col-span-1'>
              <div className='rounded-lg shadow-sm p-6'>
                <h2 className='text-2xl font-medium text-[#35322F] mb-6'>Cart Totals</h2>
                <div className='space-y-4 pb-6'>
                  <div className='flex justify-between'>
                    <span className='text-[#87857D]'>Sub Total:</span>
                    <span className='font-medium text-[#35322F]'>{formattedTotalPrice}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-[#87857D]'>Shipping:</span>
                    <span className='font-medium text-[#35322F]'>$0.00</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-[#87857D]'>Tax:</span>
                    <span className='font-medium text-[#35322F]'>$0.00</span>
                  </div>
                </div>
                <div className='flex justify-between py-6'>
                  <span className='font-medium text-lg text-[#35322F]'>Total:</span>
                  <span className='font-medium text-lg text-[#35322F]'>{formattedTotalPrice}</span>
                </div>
                <button className='w-full bg-[#2F2F2F] text-white px-6 py-4 rounded-full hover:bg-[#666766] mt-6 font-medium'>
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart