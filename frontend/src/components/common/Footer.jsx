import React from 'react'
import FooterLogo from '../../assets/images/logo-white.png'

const Footer = () => {
    return (
        <footer className='py-5 text-white'>
            <div className='container py-4'>
                <div className='row mb-5'>
                    <div className='col-md-3 pd-4'>
                        <img src={FooterLogo} alt="logo" width={170} className='logo' />
                        <div className='pt-3 pe-5'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.
                        </div>

                    </div>
                    <div className='col-md-3 pd-4'>
                        <h2 className='md-3' >Categories</h2>
                        <ul>
                            <li><a href="#" className='text-white'>Mens</a></li>
                            <li><a href="#" className='text-white'>Womens</a></li>
                            <li><a href="#" className='text-white'>Kids</a></li>
                        </ul>
                    </div>
                    <div className='col-md-3 pd-4'>
                        <h2 className='md-3'>Quick Links</h2>
                        <ul>
                            <li><a href="#" className='text-white'>Login</a></li>
                            <li><a href="#" className='text-white'>Register</a></li>
                        </ul>
                    </div>
                    <div className='col-md-3 pd-4'>
                        <h2 className='md-3'>Contact Us</h2>
                        <p className='text-white'>123 Main Street, City, Country</p>
                        <p className='text-white'>Email: info@example.com</p>
                        <p className='text-white'>Phone: +1 (123) 456-7890</p>
                    </div>
                </div>
            </div>
            <div className='container'>
                <div className='row spotlight py-5'>
                    <div className='col-md-4'>
                        <div className='d-flex justify-content-center py-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-truck" viewBox="0 0 16 16"><path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path></svg>
                            <h3 className='ps-2'>Free Shipping</h3>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='d-flex justify-content-center py-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-cash" viewBox="0 0 16 16"><path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4"></path><path d="M0 4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm3 0a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h10a2 2 0 0 1 2-2V6a2 2 0 0 1-2-2z"></path></svg>
                            <h3 className='ps-2'>Money Back Guarantee</h3>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='d-flex justify-content-center py-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-credit-card-2-back" viewBox="0 0 16 16"><path d="M11 5.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"></path><path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm13 2v5H1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1m-1 9H2a1 1 0 0 1-1-1v-1h14v1a1 1 0 0 1-1 1"></path></svg>
                            <h3 className='ps-2'>Fast Delivery</h3>
                        </div>
                    </div>
                </div>
                <div className='row'>
                    <div className='col-md-12 text-center pt-5'>
                        <p>Copyright &copy; 2024. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
