import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'
import siteConfig from '../siteConfig.json';

function Footer() {

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className='footer-container'>
            <div className='footer-inner'>

                <div className='footer-brand'>
                    <Link to='/' onClick={scrollToTop} className='footer-logo' aria-label='UBC Rapid home page'>
                        <img src='/images/rapid_logo.png' className='footer-logo-img' alt='UBC Rapid' />
                    </Link>
                    <p className='footer-text'>
                        A rapid prototyping engineering design team at UBC.
                    </p>
                    <small className='website-rights'>UBC RAPID © {new Date().getFullYear()}</small>
                </div>

                <section className='footer-contact' aria-labelledby='footer-contact-heading'>
                    <h2 id='footer-contact-heading' className='footer-heading'>Contact Us</h2>
                    <p className='footer-text'>
                        Questions or service requests? We'd love to hear from you.
                    </p>
                    <a className='footer-email' href={`mailto:${siteConfig.contactEmail}`}>
                        <i className='fas fa-envelope' aria-hidden='true'></i>
                        <span>{siteConfig.contactEmail}</span>
                    </a>
                    <div className='social-icons'>
                        <a className='social-icon-link facebook'
                            target="_blank"
                            href={siteConfig.links.facebook}
                            aria-label='Facebook'
                            rel="noreferrer"
                        >
                            <i className='fab fa-facebook-f'></i>
                        </a>
                        <a className='social-icon-link instagram'
                            target="_blank"
                            href={siteConfig.links.instagram}
                            aria-label='Instagram'
                            rel="noreferrer"
                        >
                            <i className='fab fa-instagram'></i>
                        </a>
                        <a className='social-icon-link linkedin'
                            target="_blank"
                            href={siteConfig.links.linkedin}
                            aria-label='Linkedin'
                            rel="noreferrer"
                        >
                            <i className='fab fa-linkedin'></i>
                        </a>
                    </div>
                </section>

            </div>
        </footer>
    );
}

export default Footer;
