import React from 'react'
import Layout from './common/Layout'
import { Link } from 'react-router-dom'
import ProductImg1 from '../assets/images/Mens/two.jpg'

const Checkout = () => {
    return (
        <Layout>
            <div className='container py-5'>
                <div className='row'>
                    <div className="col-md-12">
                        <nav aria-label="breadcrumb" className="py-4">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/">Home</Link>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    Checkout
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
                <div className='row'>
                    <div className='col-md-7'>
                        <h3 className='border-bottom pb-3 mb-4'>Billing Details</h3>
                        <form>
                            <div className='row'>
                                <div className='col-md-6 mb-3'>
                                    <label className='form-label'>Name</label>
                                    <input type="text" className='form-control' placeholder=' Your name' />
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <label className='form-label'>Email</label>
                                    <input type="text" className='form-control' placeholder='Your email' />
                                </div>
                                <div className='col-md-12 mb-3'>
                                    <label className='form-label'>Address</label>
                                    <input type="text" className='form-control' placeholder='Your address' />
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <label className='form-label'>City</label>
                                    <input type="text" className='form-control' placeholder='Your city' />
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <label className='form-label'>State</label>
                                    <input type="text" className='form-control' placeholder='Your state' />
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <label className='form-label'>Zip Code</label>
                                    <input type="text" className='form-control' placeholder='Your zip code' />
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <label className='form-label'>Phone</label>
                                    <input type="text" className='form-control' placeholder='Your phone number' />
                                </div>
                            </div>
                        </form>
                    </div>
                    <div className='col-md-5'>
                        <h3 className='border-bottom pb-3 mb-4'>Order Summary</h3>

                        <div className='d-flex align-items-center gap-3 mb-4'>
                            <img src={ProductImg1} width={80} alt='' />
                            <h4 className='mb-0'>Product Name</h4>
                        </div>

                        <div className='d-flex justify-content-between mb-3'>
                            <div><strong>Subtotal</strong></div>
                            <div>$19.99</div>
                        </div>

                        <div className='d-flex justify-content-between mb-3'>
                            <div><strong>Shipping</strong></div>
                            <div>$19.99</div>
                        </div>

                        <div className='d-flex justify-content-between mb-3'>
                            <div><strong>Total</strong></div>
                            <div>$19.99</div>
                        </div>

                        <div className='d-flex justify-content-end'>
                            <button className='btn btn-primary w-100'>Place Order</button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default Checkout
