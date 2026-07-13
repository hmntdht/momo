import React, { useContext } from 'react';
import { CartContext } from '../context/CartContextProvider';
import { useNavigate } from 'react-router';

// Derived price since the API doesn't return one yet
const getItemPrice = (item) => (item.cookTimeMinutes || 10) * (item.prepTimeMinutes || 10);

const Cart = () => {


  const { state, dispatch } = useContext(CartContext);
  const cartItems = state.cartItems || [];

  const totalItems = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + getItemPrice(item) * (item.quantity || 1),
    0
  );
  // console.log(subtotal, "subtotal");

  const navigate = useNavigate();

  return (
    
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-5 mb-6">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Your Cart
        </h2>
        <span className="bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
          {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <svg className="mx-auto h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p className="text-xl font-medium text-gray-600">Your cart is looking a bit empty.</p>
          <p className="text-sm text-gray-400 mt-1">Add some delicious recipes to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <div className="sm:w-40 h-40 sm:h-auto relative flex-shrink-0 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-bold text-gray-800 hover:text-amber-600 transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-lg font-bold text-gray-900">
                        रु {getItemPrice(item)}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                        {item.cuisine || 'Mediterranean'}
                      </span>
                      <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded font-medium">
                        {item.difficulty || 'Easy'}
                      </span>
                      <span className="text-xs text-amber-500 font-medium flex items-center">
                        ★ {item.rating || '4.5'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">Qty:</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            dispatch({ type: "DECREASE_QUANTITY", payload: item })
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-lg font-semibold text-gray-700 hover:bg-gray-100"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center font-semibold text-gray-800 bg-gray-100 px-2.5 py-1 rounded-md">
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() =>
                            dispatch({ type: "INCREASE_QUANTITY", payload: item })
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-lg font-semibold text-gray-700 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        dispatch({ type: "REMOVE_FROM_CART", payload: item })
                      }
                      className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:sticky lg:top-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h4>
            <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">रु {subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax</span>
                <span className="font-medium text-gray-900">रु 0.00</span>
              </div>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 mb-6">
              <span>Total</span>
              <span>रु {subtotal}</span>
            </div>
            <button onClick={() => navigate("/payment" , { state:  subtotal  })} className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-4 rounded-xl shadow-sm transition-colors duration-200 text-center block">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;