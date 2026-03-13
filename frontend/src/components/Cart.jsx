import React from 'react'
import Layout from './common/Layout'
import { Link } from 'react-router-dom'
import ProductImg1 from '../assets/images/Mens/two.jpg'

const Cart = () => {
  return (
    <Layout>
        <div className='container'>
            <div className="row">
                    <div className="col-md-12">
                        <nav aria-label="breadcrumb" className="py-4">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/">Home</Link>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    Cart
                                </li>
                            </ol>
                        </nav>
                    </div>
                    <div className='col-md-12'>
                        <h3 className='border-bottom pb-3'>Cart</h3>
                        <table className='table'>
                            <tbody>
                                <tr>
                                    <td>
                                        <img src={ProductImg1}  width="100" />
                                    </td>
                                    <td>
                                        <div className='d-flex'>
                                            <div>Product Name</div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='d-flex'>
                                            <div>1</div>
                                        </div>
                                    </td>
                                    <td>$19.99</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
        </div>
    </Layout>
  )
}

export default Cart
