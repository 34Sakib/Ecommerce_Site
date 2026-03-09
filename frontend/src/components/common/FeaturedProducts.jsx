import React from 'react'
import ProductImg1 from '../../assets/images/Mens/two.jpg'
import ProductImg2 from '../../assets/images/Mens/three.jpg'
import ProductImg3 from '../../assets/images/Mens/four.jpg'
import ProductImg4 from '../../assets/images/Mens/five.jpg'

const FeaturedProducts = () => {
  return (
    <section className='section-2 py-5'>
                <div className='container'>
                    <h2 className='text-center mb-5'>Featured Products</h2>
                    <div className='row mt-4'>
                        <div className='col-md-3 col-6'>
                            <div className=' product card border-0 shadow'>
                                <div className='card-img'>
                                    <img src={ProductImg1} alt="" className='w-100' />
                                </div>
                                <div className='card-body pt-3'>
                                    <a href="" className='text-decoration-none text-dark'>
                                        <h5 className='card-title'> Blazer</h5>
                                    </a>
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
                                    <img src={ProductImg2} alt="" className='w-100' />
                                </div>
                                <div className='card-body pt-3'>
                                    <a href="" className='text-decoration-none text-dark'>
                                        <h5 className='card-title'> Shirt</h5>
                                    </a>
                                    <div className='price'>
                                        <span className='text-muted text-decoration-line-through'>$80</span>
                                        <span className='ms-2'>$60</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-3 col-6'>
                            <div className=' product card border-0 shadow'>
                                <div className='card-img'>
                                    <img src={ProductImg3} alt="" className='w-100' />
                                </div>
                                <div className='card-body pt-3'>
                                    <a href="" className='text-decoration-none text-dark'>
                                        <h5 className='card-title'> T-Shirt</h5>
                                    </a>
                                    <div className='price'>
                                        <span className='text-muted text-decoration-line-through'>$70</span>
                                        <span className='ms-2'>$50</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-3 col-6'>
                            <div className=' product card border-0 shadow'>
                                <div className='card-img'>
                                    <img src={ProductImg4} alt="" className='w-100' />
                                </div>
                                <div className='card-body pt-3'>
                                    <a href="" className='text-decoration-none text-dark'>
                                        <h5 className='card-title'> Jeans Shirt</h5>
                                    </a>
                                    <div className='price'>
                                        <span className='text-muted text-decoration-line-through'>$90</span>
                                        <span className='ms-2'>$70</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}

export default FeaturedProducts
