import React from 'react';
import "../Error Page/ErrorPage.css";
import { Link } from 'react-router-dom';
import ErrorIcon from "../../Images/404 image.avif";
import Logo from "../../Images/Main Logo.jpeg";
import NavBar from "../../Components/NavBarComponent"
import Footer from '../Footer';
const ErrorPage = () => {
    return (
        <>
            <NavBar />
            <section className="Error_page">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="error_title">
                                <div className="errorlogo">
                                    <img src={Logo}
                                        alt="company logo" />
                                </div>
                                <div className="ErrorDesc">
                                    <h2><span>404</span> That's An Error</h2>
                                    <p>The requested URL /badpage was not found on this server. That's all we know. Please Go To Home Page</p>
                                    <Link to="/">Home</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="ErrorRight">
                                <div className="errorImg">
                                    <img src={ErrorIcon} alt="404 Error Digital Marketing" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer/>
        </>
    )
}

export default ErrorPage;
