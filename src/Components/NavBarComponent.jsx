import React from 'react';
import "../CSS/NavBar.css";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import $ from "jquery";

import Logo from "../Images/Main Logo.jpeg";

import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';


const NavBarComponent = () => {

    const [custName, setcustName] = useState("");
    const [custEmail, setcustEmail] = useState("");
    const [custPhone, setcustPhone] = useState("");
    const [custMessage, setcustMessage] = useState("");
    const [custCheckIn, setcustCheckIn] = useState("");
    const [custCheckOut, setcustCheckOut] = useState("");

    const OnSubmit = (e) => {
        var body = '<!DOCTYPE html><html><head><title>Dahigaon Lake Resort</title><meta http-equiv="Content-Type" content="text/html; charset=utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="X-UA-Compatible" content="IE=edge"></head><body style="margin:0!important;padding:0!important;background-color:#eee" bgcolor="#eeeeee"><div style="display:none;font-size:1px;color:#fefefe;line-height:1px;font-family:Open Sans,Helvetica,Arial,sans-serif;max-height:0;max-width:0;opacity:0;overflow:hidden"></div><table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#fff"><tr><td align="center" style="background-color:#eee" bgcolor="#eeeeee"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px"><tr><td align="center" valign="top" style="font-size:0;padding:10px" bgcolor="#023d6e"><div style="display:inline-block;max-width:100%;min-width:100px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:100%"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:6px;font-weight:800;line-height:10px" class="mobile-center"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px"><tr><td width="100%" align="center" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:800;line-height:24px;padding:10px"><a href="tel:+91 986745454" style="text-decoration:none;color:#77c26d;font-family:serif;font-size:16px">Leade Generate for Dahigaon Lake Resort</a></td></tr></table></td></tr></table></div></td></tr><tr><td align="center" valign="top" style="font-size:0;padding:15px" bgcolor="#fff"><div style="display:inline-block;max-width:100%;min-width:100px;vertical-align:top;display:fle;justify-content:center;align-items:center;width:100%"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:100%"><tr><td align="center" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:36px;font-weight:800;line-height:48px" class="mobile-center"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px"><tr><td width="100%" align="center" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-weight:800"><img style="width:80%;height:170px" src="https://dahigaonlakeresortkarjat.in/static/media/Main%20Logo.57a41dca45fe9f6df438.jpeg" alt=""></td></tr></table></td></tr></table></div></td></tr><tr><td align="center" valign="top" style="font-size:0;padding:0" bgcolor="#023d6e"><div style="display:inline-block;max-width:100%;min-width:100px;vertical-align:top;display:fle;justify-content:center;align-items:center;width:100%"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:100%"><tr><td width="100%" align="center" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:800;padding:10px 0" class="mobile-center"><h1 style="text-transform:capitalize;font-size:14px;font-weight:500;margin:0;text-align:center;color:#77c26d">Client Enquiry Details</h1></td></tr></table></div></td></tr><tr><td align="center" height="100%" valign="top" width="100%" style="padding:0 35px 35px 35px;background-color:#fff" bgcolor="#eee"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:660px"><tr><td width="100%" align="center" valign="top" style="font-size:0"><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;text-align:center;width:100%"><table width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="max-width:300px"><tr><td width="100%" align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Name:</p><p style="font-size:14px;font-weight:500;color:#111">' + custName + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td width="100%" align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Number:</p><p style="font-size:14px;font-weight:500;color:#111">' + custPhone + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Email:</p><p style="font-size:14px;font-weight:500;color:#111">' + custEmail + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Check In:</p><p style="font-size:14px;font-weight:500;color:#111">' + custCheckIn + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Check Out:</p><p style="font-size:14px;font-weight:500;color:#111">' + custCheckOut + '</p></td></tr></table></div></td></tr></table></td></tr><tr><td width="100%" align="center" bgcolor="#023d6e" style="padding:10px 0"><p style="color:#77c26d;font-weight:500;font-size:1rem;padding:0;margin:0">© Copyright 2022 Dahigaon Lake Resort</p></td></tr></table></td></tr></table></body></html>';



        $.post("https://skdm.in/server/v1/send_lead_mail.php", {

            toEmail: "daddu.tamhankar01@gmail.com",
            fromEmail: "skdmlead@gmail.com",
            bccMail: "skdmlead@gmail.com",
            mailSubject: "New Customer Lead",
            mailBody: body,
            accountName: "seasight",
            accountLeadSource: "https://dahigaonlakeresortkarjat.in/",
            checkin: custCheckIn,
            checkout: custCheckOut,
            accountLeadName: custName,
            accountLeadEmail: custEmail,
            accountLeadPhone: custPhone,
        },

            function (dataa, status) {
                console.log('data :' + dataa);
                console.log("name:" + custName);
                console.log("name:" + custEmail);
                console.log("name:" + custPhone);
                console.log("name:" + custCheckIn);
                console.log("name:" + custCheckOut);

            });

        alert("Your Form has Submitted Our team will contact with You  soon.");
        e.preventDefault()

        return false;

    }


    const ModalBtn = {
        backgroundColor: "rgb(10 50 109)",
        position: "fixed",
        margin: "0",
        bottom: "20%",
        color: "#6abb6e",
        padding: "6px 14px",
        fontSize: "1.1rem",
        textDecoration: "none",
        fontWeight: "700",
        opacity: "1",
        right: "-60px",
        zIndex: "10000",
        borderTopLeftRadius: "6px",
        borderTopRightRadius: "6px",
        transform: "rotate( 270deg)",
    }

    const COption = {
        margin: "10px 0px 10px 0px"
    }
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <Navbar collapseOnSelect expand="lg" variant="dark">
                <Container>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <Link to='/'>Home</Link>
                            <Link to='/best-lake-resort-karjat'>Events</Link>
                            <Link to='/resort-karjat'>Accommodation</Link>
                        </Nav>
                        <Navbar.Brand>
                            <Link to="/"> 
                                <div className='mid-logo'>
                                    <div className='LogoImage'>
                                        <img src={Logo} alt="Logo" />
                                    </div>
                                </div>
                            </Link>
                        </Navbar.Brand>
                        <Nav className="me-auto">
                            <Link to='/resort-restaurant-karjat'>Restaurants</Link>
                            <Link to='/lake-view-resort-karjat'>Gallery</Link>
                            <Link to='/family-resort-karjat'>About Us</Link>
                            <Link to='/top-lake-resort-karjat'>Contact Us</Link>
                        </Nav>
                    </Navbar.Collapse>
                    <div className='SmallSLogo'>
                        <div className='mid-logo'>
                            <div className='LogoImage'>
                                <img src={Logo} alt="" />
                            </div>
                        </div>
                    </div>
                </Container>
            </Navbar>

            <Button style={ModalBtn} variant="primary" onClick={handleShow}>
                Booking Form
            </Button>


            <form className="form">
                <Modal show={show} onHide={handleClose}>
                    <Modal.Header closeButton>
                        <Modal.Title> Booking Form </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Form.Label>Name</Form.Label>
                            <Form.Control type="Text" placeholder="Enter Name" onChange={(e) => setcustName(e.target.value)} />
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="Email" placeholder="Enter email" onChange={(e) => setcustEmail(e.target.value)} />
                            <Form.Label>Contact</Form.Label>
                            <Form.Control type="Number" placeholder="Enter Number" onChange={(e) => setcustPhone(e.target.value)} />
                            {/* <Form.Label>No Of Person</Form.Label>
                            <Form.Control type="Number" placeholder="Enter Number" onChange={(e) => setcustMessage(e.target.value)} /> */}
                            <div className='date'>
                                <div className='row'>
                                    <div className='col-md-6'>
                                        <div className='Check-In'>
                                            <h6>Check In</h6>
                                            <Form.Control type="Date" placeholder='Check In' onChange={(e) => setcustCheckIn(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className='col-md-6'>
                                        <div className='Check-Out'>
                                            <h6>Check Out</h6>
                                            <Form.Control type="Date" placeholder='Check Out' onChange={(e) => setcustCheckOut(e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Close
                        </Button>
                        <Button variant="primary" onClick={() => {
                            handleClose();
                            OnSubmit()
                        }}>
                            Submit
                        </Button>
                    </Modal.Footer>
                </Modal>
            </form>
        </>
    )
}

export default NavBarComponent