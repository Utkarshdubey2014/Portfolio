import React, { useState } from 'react'
import GradientText from '../components/GradientText'
import { MdEmail } from "react-icons/md"
import "../css/contact.css"
import classNames from 'classnames'
import insta from "../assets/social.png"
import Utkarsh from "../assets/UTk.jpg"
import { useRef } from 'react';
import { toast } from 'react-toastify';
import { BiLogoLinkedin, BiLogoGithub } from "react-icons/bi"

const defaultFormValue = {
  name: "",
  email: "",
  message: ""
}

function Contact() {
  const form = useRef();
  const [formData, setFormData] = useState(defaultFormValue)
  
  const inputDiv = classNames("flex flex-col")
  const label = classNames("text-[var(--white-primary)] font-semibold tracking-wide text-[13.5px] pb-3")
  const inputField = classNames("text-[var(--white-primary)] text-[11.px] font-medium tacking-wide bg-[var(--black-secondary)] outline-none border-none px-3 py-2 rounded-2")
  const socialsLogo = classNames("w-[30px] h-[30px] text-[#fff] duration-1000")
  
  const toastContainer = {
    backgroundColor: "var(--black-secondary)",
    color: "var(--white-primary)"
  }

  const handleOnChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!formData.email.match(emailRegex)) {
      toast.warning("Enter a Valid Email!", { style: toastContainer })
      return;
    }
    else if (formData.name.length <= 3) {
      toast.warning("Enter your Full Name", { style: toastContainer })
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c8222f10-1ad3-459e-b299-c68c9fe6e85d",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Email Sent Successfully!", { style: toastContainer });
        setFormData(defaultFormValue);
      } else {
        toast.error("Something went wrong. Please try again.", { style: toastContainer });
      }
    } catch (error) {
      toast.error("Error submitting form. Please try again.", { style: toastContainer });
    }
  };

  return (
    <section id='contact' className='md:mx-auto max-w-7xl px-4 sm:px-10 md:px-8 py-10'>
      <div className='flex flex-col-reverse gap-y-0 md:gap-y-0 md:flex-row items-center justify-between md:items-end relative' data-aos="fade-up"
        data-aos-anchor-placement="top-bottom">

        <div className='flex flex-col items-center justify-center md:items-start md:justify-start gap-y-5 md:gap-y-4 w-[100%] md:w-[70%]'>
          <h1>
            <GradientText className="font-bold text-[33px] sm:text-[40px]  md:text-start md:text-[34px] lg:text-[40px] leading-[40px] md:leading-[36px] lg:leading-[54px]" tag="span" text="Get In Touch" />
          </h1>
          <p className='text-[var(--white-primary)] w-[100%] md:w-[80%] lg:w-[70%] text-[13.5px] font-medium tracking-wide text-center  md:text-start'>Have a project in mind? Looking to partner or work together? Reach out through my Social Media links or through the form. I'll get back to you in the next 48Hours</p>
          <div className='flex items-center gap-x-4'>
            <a target='_blank' rel="noreferrer" href='https://www.linkedin.com/in/utk/' className='px-2 py-[7px] bg-[#0e76a9] rounded-[50%] duration-500 ease-in-out hover:cursor-pointer hover:bg-[#000]'>
              <BiLogoLinkedin className={socialsLogo} />
            </a>
            <a target='_blank' rel="noreferrer" href='https://github.com/Utkarshdubey2014' className='px-2 py-[7px] bg-[#333333] rounded-[50%] duration-500 ease-in-out hover:cursor-pointer hover:bg-[#000]'>
              <BiLogoGithub className={socialsLogo} />
            </a>
            <a target='_blank' rel="noreferrer" className='w-[30px] h-[30px] text-[#fff] duration-500 ease-in-out hover:cursor-pointer hover:bg-[#000]'
              href='https://www.instagram.com/utkarshdubey2019/'>
              <img src={insta} alt="Instagram" className={socialsLogo} />
            </a>
            <a target='_blank' rel="noreferrer" href="mailto:Utkarshdubey2014@gmail.com" className='px-2 py-[7px] bg-[#ea4335] rounded-[50%] duration-500 ease-in-out hover:cursor-pointer hover:bg-[#000]'>
              <MdEmail className={socialsLogo} />
            </a>
          </div>
        </div>
        <div className='w-[250px] h-[240px] md:absolute md:right-0 md:-bottom-12'>
          <img className='w-full h-full rounded-[50%] bg-[#fff] object-cover border-[10px] border-[#b16cea]' src={Utkarsh} alt='Owner Profile' />
        </div>
      </div>
      
      <section className='py-10 w-[100%] md:w-[65%] lg:w-[50%]'>
        <form className='flex flex-col gap-y-5' ref={form} onSubmit={handleSubmit}>
          <input type="hidden" name="access_key" value="c8222f10-1ad3-459e-b299-c68c9fe6e85d" />
          <div className={inputDiv}>
            <label className={label}>Your Name </label>
            <input className={inputField} onChange={handleOnChange} name='name' type='text' placeholder='Enter your name' value={formData.name} required />
          </div>
          <div className={inputDiv}>
            <label className={label}>Your Email </label>
            <input className={inputField} onChange={handleOnChange} name='email' type='email' placeholder='Enter your Email' value={formData.email} required />
          </div>
          <div className={inputDiv}>
            <label className={label}>Tell me a bit more about you are looking for? </label>
            <textarea name='message' onChange={handleOnChange} className={inputField} rows={10} cols={10} maxLength={300} type='text' required value={formData.message} />
          </div>
          <button className='text-[14px] font-semibold tracking-wide text-[var(--white-primary)] w-fit px-6 rounded-[36px] py-3 bg-gradient-to-r from-[#B16CEA] via-[#FF5E69] via-[#FF8A56] to-[#ffa84b]' type='submit'>SUBMIT NOW</button>
        </form>
      </section>
    </section>
  )
}

export default Contact