import React, { useState } from 'react';
import Layout from './common/Layout';
import ProductImg from '../assets/images/Mens/two.jpg';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, FreeMode, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { Rating } from 'react-simple-star-rating'
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

const Product = () => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [rating, setRating] = useState(4);

    const images = [ProductImg, ProductImg, ProductImg, ProductImg];

    return (
        <Layout>
            <div className="container product-detail">
                <div className="row">
                    <div className="col-md-12">
                        <nav aria-label="breadcrumb" className="py-4">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/">Home</Link>
                                </li>
                                <li className="breadcrumb-item">
                                    <Link to="/shop">Shop</Link>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    Product
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>

                <div className="row mb-5">
                    <div className="col-md-5">
                        <div className="row">
                            <div className="col-2">
                                <Swiper
                                    direction="vertical"
                                    onSwiper={setThumbsSwiper}
                                    spaceBetween={10}
                                    slidesPerView={4}
                                    freeMode={true}
                                    watchSlidesProgress={true}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper"
                                >
                                    {images.map((img, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="content">
                                                <img
                                                    src={img}
                                                    alt={`Thumb ${index + 1}`}
                                                    className="w-100"
                                                />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            <div className="col-10">
                                <Swiper
                                    spaceBetween={10}
                                    navigation={true}
                                    style={{
                                        '--swiper-navigation-color': '#000'
                                    }}
                                    thumbs={{
                                        swiper:
                                            thumbsSwiper && !thumbsSwiper.destroyed
                                                ? thumbsSwiper
                                                : null,
                                    }}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper2"
                                >
                                    {images.map((img, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="content">
                                                <img
                                                    src={img}
                                                    alt={`Product ${index + 1}`}
                                                    className="w-100"
                                                />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-7">
                        <h2>Product</h2>
                        <div className="d-flex align-items-center mb-3">
                            <Rating
                                initialValue={rating}
                                size={20}
                                readonly
                            />
                            <span className="ms-2 text-muted">10 Reviews</span>
                        </div>
                        <div className="price">
                            <span className='text-muted text-decoration-line-through'>$100</span>
                            <span className='ms-2'>$80</span>
                        </div>
                        <div>
                            100% cotton, soft and comfortable. Machine washable.
                        </div>
                        <div className='pt-3'>
                            <strong>Select Size</strong>
                            <div className='sizes pt-2'>
                                <button className='btn btn-size'>S</button>
                                <button className='btn btn-size ms-1'>M</button>
                                <button className='btn btn-size ms-1'>L</button>
                                <button className='btn btn-size ms-1'>XL</button>
                            </div>
                        </div>
                        <div className='add-to-cart my-4'>
                            <button className='btn btn-primary text-uppercase'>Add To Cart</button>
                        </div>
                        <hr />
                        <div>
                            <strong>SKU: </strong>
                            <span className='ms-2 text-muted'>123456789</span>
                        </div>
                    </div>
                </div>
                <div className='row pb-5'>
                    <div className='col-md-12'>
                        <Tabs
                            defaultActiveKey="profile"
                            id="uncontrolled-tab-example"
                            className="mb-3"
                        >
                            <Tab eventKey="home" title="Description">
                                Tab content for Description
                            </Tab>
                            <Tab eventKey="profile" title="Reviews">
                                Tab content for reviews
                            </Tab>
                        </Tabs>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Product;