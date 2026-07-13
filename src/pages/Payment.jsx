import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router';
import CryptoJS from 'crypto-js';
import { v4 as uuidv4 } from 'uuid';


const Payment = () => {
    const location = useLocation();
    const subtotal = location?.state?.subtotal ?? location?.state;

    const [transactionUUID] = useState(() => uuidv4());
    const [signature, setSignature] = useState('');

    useEffect(() => {
        if (subtotal == null) return;

        const hash = CryptoJS.HmacSHA256(
            `total_amount=${subtotal},transaction_uuid=${transactionUUID},product_code=EPAYTEST`,
            import.meta.env.VITE_ESEWA_SECRET_KEY
        );
        setSignature(CryptoJS.enc.Base64.stringify(hash));
    }, [subtotal, transactionUUID]);

    if (subtotal == null) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-pulse text-gray-500 font-medium">
                    Loading order details...
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center p-4 bg-gray-50 min-h-[400px]">
            <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                
                {/* Header & eSewa branding color vibe */}
                <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Order Summary</h2>
                    <p className="text-sm text-gray-500 mt-1">Please review your total before proceeding to payment.</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 border-t border-b border-gray-100 py-4 mb-6">
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Subtotal</span>
                        <span>Rs. {subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Tax & Charges</span>
                        <span>Rs. 0</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold text-gray-900 pt-2 border-t border-dashed border-gray-100">
                        <span>Total Amount</span>
                        <span className="text-emerald-600">Rs. {subtotal}</span>
                    </div>
                </div>

                {/* eSewa Form */}
                <form action="https://rc-epay.esewa.com.np/api/epay/main/v2/form" method="POST">
                    {/* Hidden utility fields required by eSewa */}
                    <input type="hidden" id="amount" name="amount" defaultValue={subtotal} required />
                    <input type="hidden" id="tax_amount" name="tax_amount" defaultValue={0} required />
                    <input type="hidden" id="total_amount" name="total_amount" defaultValue={subtotal} required />
                    <input type="hidden" id="transaction_uuid" name="transaction_uuid" defaultValue={transactionUUID} required />
                    <input type="hidden" id="product_code" name="product_code" defaultValue="EPAYTEST" required />
                    <input type="hidden" id="product_service_charge" name="product_service_charge" defaultValue={0} required />
                    <input type="hidden" id="product_delivery_charge" name="product_delivery_charge" defaultValue={0} required />
                    <input type="hidden" id="success_url" name="success_url" defaultValue="https://developer.esewa.com.np/success" required />
                    <input type="hidden" id="failure_url" name="failure_url" defaultValue="https://developer.esewa.com.np/failure" required />
                    <input type="hidden" id="signed_field_names" name="signed_field_names" defaultValue="total_amount,transaction_uuid,product_code" required />
                    <input type="hidden" id="signature" name="signature" defaultValue={signature} required />

                    {/* eSewa custom colored button */}
                    <button 
                        type="submit" 
                        disabled={!signature}
                        className="w-full py-3 px-4 bg-[#60bb46] hover:bg-[#52a23b] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-xl shadow-sm transition-all duration-150 text-center block"
                    >
                        {!signature ? 'Generating Signature...' : 'Pay with eSewa'}
                    </button>
                </form>

                <p className="text-center text-xs text-gray-400 mt-4">
                    You will be redirected to eSewa to securely complete your payment.
                </p>
            </div>
        </div>
    );
};

export default Payment;