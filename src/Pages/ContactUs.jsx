import React, { useState } from 'react';
import "../CSS/ContactUs.css";
import NavBarComponent from '../Components/NavBarComponent';
import $ from "jquery"

///////
import Roll from 'react-reveal/Roll';
import Rotate from 'react-reveal/Rotate';
import Zoom from 'react-reveal/Zoom';
import Fade from 'react-reveal/Fade';
import { MetaTags } from 'react-meta-tags';

import { MdLocationPin } from 'react-icons/md';
import { HiMail } from 'react-icons/hi';
import { CgMediaPodcast } from 'react-icons/cg';
import { IoCall } from 'react-icons/io5';

import { RiWhatsappLine } from 'react-icons/ri';
import { BsInstagram } from 'react-icons/bs';
import { AiOutlineTwitter } from 'react-icons/ai';
import { GrFacebookOption } from 'react-icons/gr';


import Footer from '../Components/Footer';

const ContactUs = () => {

  const [custName, setcustName] = useState("");
  const [custEmail, setcustEmail] = useState("");
  const [custPhone, setcustPhone] = useState("");
  const [custMessage, setcustMessage] = useState("");

  const submitForm = (e) => {

    // var custName = e.target.value
    // var custEmail = e.target.value
    // var custPhone = e.target.value
    // var custMessage = e.target.value
    // console.log(custName)
    // if ($("#custName").val() !== '') {
    //     custName = $("#custName").val();
    // } else {
    // }
    // if ($("#custPhone").val() !== '') {
    //     custPhone = $("#custPhone").val();
    // } else {
    // }
    // if ($("#custEmail").val() !== '') {
    //     custEmail = $("#custEmail").val();
    // } else 
    // }
    // if ($("#custMessage").val() !== '') {
    //     custMessage = $("#custMessage").val();
    // } else {
    // }
    // console.log(custName + "" + custPhone);

    var body = '<!DOCTYPE html><html><head><title>Dahigaon Lake Resort</title><meta http-equiv="Content-Type" content="text/html; charset=utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="X-UA-Compatible" content="IE=edge"></head><body style="margin:0!important;padding:0!important;background-color:#eee" bgcolor="#eeeeee"><div style="display:none;font-size:1px;color:#fefefe;line-height:1px;font-family:Open Sans,Helvetica,Arial,sans-serif;max-height:0;max-width:0;opacity:0;overflow:hidden"></div><table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#fff"><tr><td align="center" style="background-color:#eee" bgcolor="#eeeeee"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px"><tr><td align="center" valign="top" style="font-size:0;padding:10px" bgcolor="#023d6e"><div style="display:inline-block;max-width:100%;min-width:100px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:100%"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:6px;font-weight:800;line-height:10px" class="mobile-center"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px"><tr><td width="100%" align="center" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:800;line-height:24px;padding:10px"><a href="tel:+91 986745454" style="text-decoration:none;color:#77c26d;font-family:serif;font-size:16px">Leade Generate for Dahigaon Lake Resort</a></td></tr></table></td></tr></table></div></td></tr><tr><td align="center" valign="top" style="font-size:0;padding:15px" bgcolor="#fff"><div style="display:inline-block;max-width:100%;min-width:100px;vertical-align:top;display:fle;justify-content:center;align-items:center;width:100%"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:100%"><tr><td align="center" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:36px;font-weight:800;line-height:48px" class="mobile-center"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px"><tr><td width="100%" align="center" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-weight:800"><img style="width:80%;height:170px" src="https://dahigaonlakeresortkarjat.in/static/media/Main%20Logo.57a41dca45fe9f6df438.jpeg" alt="Logo"></td></tr></table></td></tr></table></div></td></tr><tr><td align="center" valign="top" style="font-size:0;padding:0" bgcolor="#023d6e"><div style="display:inline-block;max-width:100%;min-width:100px;vertical-align:top;display:fle;justify-content:center;align-items:center;width:100%"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:100%"><tr><td width="100%" align="center" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:800;padding:10px 0" class="mobile-center"><h1 style="text-transform:capitalize;font-size:14px;font-weight:500;margin:0;text-align:center;color:#77c26d">Client Enquiry Details</h1></td></tr></table></div></td></tr><tr><td align="center" height="100%" valign="top" width="100%" style="padding:0 35px 35px 35px;background-color:#fff" bgcolor="#eee"><table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:660px"><tr><td width="100%" align="center" valign="top" style="font-size:0"><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;text-align:center;width:100%"><table width="100%" align="center" border="0" cellpadding="0" cellspacing="0" style="max-width:300px"><tr><td width="100%" align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Name:</p><p style="font-size:14px;font-weight:500;color:#111">' + custName + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td width="100%" align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Number:</p><p style="font-size:14px;font-weight:500;color:#111">' + custPhone + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Email:</p><p style="font-size:14px;font-weight:500;color:#111">' + custEmail + '</p></td></tr></table></div><div style="display:inline-block;max-width:50%;min-width:240px;vertical-align:top;width:100%"><table align="left" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:300px"><tr><td align="left" valign="top" style="font-family:Open Sans,Helvetica,Arial,sans-serif;font-size:16px;font-weight:400;line-height:24px"><p style="font-size:16px;font-weight:600;color:#0a316d">Customer Message:</p><p style="font-size:14px;font-weight:500;color:#111">' + custMessage + '</p></td></tr></table></div></td></tr></table></td></tr><tr><td width="100%" align="center" bgcolor="#023d6e" style="padding:10px 0"><p style="color:#77c26d;font-weight:500;font-size:1rem;padding:0;margin:0">© Copyright 2023 Dahigaon Lake Resort</p></td></tr></table></td></tr></table></body></html>';

    $.post("https://skdm.in/server/v1/send_lead_mail.php", {

      toEmail: "daddu.tamhankar01@gmail.com",
      fromEmail: "skdmlead@gmail.com",
      bccMail: "skdmlead@gmail.com",
      mailSubject: "New Customer Lead",
      mailBody: body,
      accountName: "seasight",
      accountLeadSource: "https://dahigaonlakeresortkarjat.com/",
      accountLeadName: custName,
      accountLeadEmail: custEmail,
      accountLeadPhone: custPhone,
    },

      function (dataa, status) {
        console.log('data :' + dataa);
        console.log("name:" + custName);

      });

    alert("Your Form has Submitted Our team will contact with You  soon.");
    e.preventDefault()

    return false;

  }


  return (
    <>
      <MetaTags>
        <title>Top Lake Resort in Karjat | Dahigaon Lake Resort</title>
        <meta title="Top Lake Resort in Karjat | Dahigaon Lake Resort" />
        <meta name="description" content="Escape to the pinnacle of serenity at the Top Lake Resort in Karjat. Immerse yourself in nature's beauty and luxury amenities. Book your stay !!!" />
        <meta name="keywords" content="Best Resort in Karjat,Best Lake Resort in Karjat,Resort in Karjat,Resort with Restaurant in Karjat,Lake View Resort in Karjat,Family Resort in Karjat,Top Lake Resort in Karjat" />
        <link rel="canonical" href="https://dahigaonlakeresortkarjat.in/top-lake-resort-karjat" />
        <meta http-equiv="cache-control" content="no-cache" />
        <meta http-equiv="expires" content="0" />
        <meta http-equiv="pragma" content="no-cache" />
        <meta property="og:title" content="Top Lake Resort in Karjat | Dahigaon Lake Resort" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dahigaonlakeresortkarjat.in/" />
        <meta property="og:description" content="Escape to the pinnacle of serenity at the Top Lake Resort in Karjat. Immerse yourself in nature's beauty and luxury amenities. Book your stay !!!" />
        <meta property="og:image" content="https://dahigaonlakeresortkarjat.in/static/media/Main%20Logo.57a41dca45fe9f6df438.jpeg" />
      </MetaTags>

      {/* /////////////////////////////// section 1 /////////////////////////////////// */}
      <section className='ContactUsSection1'>
        <div className='ContactUs-banner'>
          <NavBarComponent />
          <div className='ContactUs-banner-text'>
            {/* <Slide left>
                        <div className='Text'>
                            <h4>An actor has to burn inside with an outer ease.</h4>
                            </div>
                        </Slide> */}
            <div className='CUS1-Text'>
              <Zoom top>
                <h1>Dahigaon Lake Resort</h1>
              </Zoom>
              <Fade bottom>
                <p>The days are long, but the years are short.</p>
              </Fade>
            </div>
          </div>
        </div>
      </section>

      {/* /////////////////////////////// section 2 /////////////////////////////////// */}

      {/* ///////////////////////////////// section 2 /////////////////////////////////////////// */}


      <section className="Contact-Us-2">
        <div className='container'>
          <div className="row">
            <div className='row'>
              <div className='Office-Details'>
                <h3>
                  <Rotate top left cascade>
                    Office Details
                  </Rotate>

                </h3>
              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='Contact-info'>
                <div className='Contact-info-item'>
                  <div className='Contact-info-icon'>
                    <Zoom cascade>
                      <MdLocationPin />
                    </Zoom>
                  </div>
                  <div className='Contact-info-text'>
                    <h2>Address</h2>
                    <Fade cascade>
                      <span>Karjat-Dahivali-Vengaon Road, At : Dahigaon, Taluka : Karjat, District : Raigad, Maharashtra-410201</span>
                    </Fade>

                  </div>
                </div>

              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='Contact-info'>
                <div className='Contact-info-item'>
                  <div className='Contact-info-icon'>
                    <Zoom cascade>
                      <HiMail />
                    </Zoom>
                  </div>
                  <div className='Contact-info-text'>

                    <h2>E-Mail</h2>
                    <Fade cascade>
                      <a style={{ color: "#000" }}
                        href="mailto:pvdgroup@gmail.com">pvdgroup@gmail.com</a>
                    </Fade>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='Contact-info'>
                <div className='Contact-info-item'>
                  <div className='Contact-info-icon'>
                    <Zoom cascade>
                      <CgMediaPodcast />
                    </Zoom>
                  </div>
                  <div className='Contact-info-text'>
                    <h2>Social Media</h2>
                    <Fade cascade>
                      <button className='Social-icon'><a href="https://wa.me/8898999989"><RiWhatsappLine /></a></button>
                      <button className='Social-icon'><a target="_blank" href='https://www.instagram.com/dahigaonlake/?igshid=MDJmNzVkMjY%3D'><BsInstagram /></a></button>
                      <button className='Social-icon'><a target="_blank" href='https://www.facebook.com/profile.php?id=100064186357674'><GrFacebookOption /></a></button>
                    </Fade>

                  </div>
                </div>

              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='Contact-info'>
                <div className='Contact-info-item'>
                  <div className='Contact-info-icon'>
                    <Zoom cascade>
                      <IoCall />
                    </Zoom>
                  </div>
                  <div className='Contact-info-text'>
                    <h2>Contact</h2>
                    <Fade cascade>
                      <span>889 899 9989</span>
                    </Fade>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* //////////////////////////// section 4 //////////////////////////////////////////////// */}

      <section className='ContactUs-form-Section-4'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-5 col-sm-12'>
              <div className='contact-form-image'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d30192.54545054942!2d73.36031!3d18.928376!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7fb6e7decc8f1%3A0x6a586b64d42d6d29!2sDahigaon%20Lake%20Resort!5e0!3m2!1sen!2sin!4v1700657184297!5m2!1sen!2sin" width="100%" height="100%" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>

            </div>
            <div className='col-md-7 col-sm-12'>
              <div className='Name-input'>
                <div className="row">
                  <div className="col">
                    <input type="text" className="form-control custName" onChange={(e) => setcustName(e.target.value)} placeholder="First name" />
                  </div>
                </div>
              </div>

              <div className='Email'>
                <input type="email" className="form-control custEmail" onChange={(e) => setcustEmail(e.target.value)} placeholder="Email" />
              </div>

              <div className='Phone-no'>
                <input type="number" className="form-control custPhone" onChange={(e) => setcustPhone(e.target.value)} placeholder="contact no" />
              </div>
              <div className='message'>
                <textarea type="text" className="form-control custMessage" onChange={(e) => setcustMessage(e.target.value)} placeholder='message' />
              </div>
              <button className='form-submit-button' onClick={submitForm}>Submit</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />


    </>
  )
}

export default ContactUs;