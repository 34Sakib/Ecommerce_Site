import React from 'react'
import Layout from './common/Layout'
import Hero from './common/Hero'
import ProductImg1 from '../assets/images/Mens/two.jpg'
import { Link } from 'react-router-dom'

const Shop = () => {
  return (
    <Layout>
      <div className='container'>
        <nav aria-label="breadcrumb" className='py-4'>
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="#">Home</a></li>
            <li class="breadcrumb-item active" aria-current="page">Shop</li>
          </ol>
        </nav>
        <div className='row'>
          <div className='col-md-4'>
            <div className='card shadow border-0 mb-3'>
              <div className='card body p-4'>
                <h5 className='mb-3'>Categories</h5>
                <ul className='list-unstyled'>
                  <li className='md-2'>
                    <input type="checkbox" />
                    <label htmlFor="" className='ps-2'>Kids</label>
                  </li>
                  <li className='md-2'>
                    <input type="checkbox" />
                    <label htmlFor="" className='ps-2'>Mens</label>
                  </li>
                  <li className='md-2'>
                    <input type="checkbox" />
                    <label htmlFor="" className='ps-2'>Womens</label>
                  </li>
                </ul>
              </div>
            </div>
            <div className='card shadow border-0 mb-3'>
              <div className='card body p-4'>
                <h5 className='mb-3'>Brands</h5>
                <ul className='list-unstyled'>
                  <li className='md-2'>
                    <input type="checkbox" />
                    <label htmlFor="" className='ps-2'>Puma</label>
                  </li>
                  <li className='md-2'>
                    <input type="checkbox" />
                    <label htmlFor="" className='ps-2'>Nike</label>
                  </li>
                  <li className='md-2'>
                    <input type="checkbox" />
                    <label htmlFor="" className='ps-2'>Adidas</label>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className='col-md-8'>
            <div className='row pb-5'>
              <div className='col-md-3 col-6'>
                <div className=' product card border-0 shadow'>
                  <div className='card-img'>
                    <Link to="/product">
                      <img src={ProductImg1} alt="" className='w-100' />
                    </Link>
                  </div>
                  <div className='card-body pt-3'>
                    <Link to="/product" className='text-decoration-none text-dark'>
                      <h5 className='card-title'> Blazer</h5>
                    </Link>
                    <div className='price'>
                      <span className='text-muted text-decoration-line-through'>$100</span>
                      <span className='ms-2'>$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-3 col-6'>
                <div className=' product card border-0 shadow'>
                  <div className='card-img'>
                    <Link to="/product">
                      <img src={ProductImg1} alt="" className='w-100' />
                    </Link>
                  </div>
                  <div className='card-body pt-3'>
                    <Link to="/product" className='text-decoration-none text-dark'>
                      <h5 className='card-title'> Blazer</h5>
                    </Link>
                    <div className='price'>
                      <span className='text-muted text-decoration-line-through'>$100</span>
                      <span className='ms-2'>$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-3 col-6'>
                <div className=' product card border-0 shadow'>
                  <div className='card-img'>
                    <Link to="/product">
                      <img src={ProductImg1} alt="" className='w-100' />
                    </Link>
                  </div>
                  <div className='card-body pt-3'>
                    <Link to="/product" className='text-decoration-none text-dark'>
                      <h5 className='card-title'> Blazer</h5>
                    </Link>
                    <div className='price'>
                      <span className='text-muted text-decoration-line-through'>$100</span>
                      <span className='ms-2'>$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-3 col-6'>
                <div className=' product card border-0 shadow'>
                  <div className='card-img'>
                    <Link to="/product">
                      <img src={ProductImg1} alt="" className='w-100' />
                    </Link>
                  </div>
                  <div className='card-body pt-3'>
                    <Link to="/product" className='text-decoration-none text-dark'>
                      <h5 className='card-title'> Blazer</h5>
                    </Link>
                    <div className='price'>
                      <span className='text-muted text-decoration-line-through'>$100</span>
                      <span className='ms-2'>$80</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Shop
