import React from 'react'
import { FooterContainer, FooterWrap, FooterLinksContainer, FooterLinkWrapper, FooterLinkItems, FooterLinkTitle, FooterLink } from './FooterElements'
import { FaFacebook, FaYoutube,FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { SocialMedia,SocialMediaWrap, SocialLogo, WebsiteRights, SocialIcons, SocialIconLink } from './FooterElements'
import { animateScroll as scroll } from 'react-scroll'

const Footer = () => {

    const toggleHome = () =>{
        scroll.scrollToTop()
      }
  return (
    <FooterContainer>
        <FooterWrap>
            <FooterLinksContainer>
                <FooterLinkWrapper>
                    <FooterLinkItems>
                        <FooterLinkTitle>About us</FooterLinkTitle>
                            <FooterLink to ="/signin">How it works</FooterLink>
                            <FooterLink to ="/signin">Testimonials</FooterLink>
                            <FooterLink to ="/signin">Careers</FooterLink>
                            <FooterLink to ="/signin">Investors</FooterLink>
                            <FooterLink to ="/signin">Terms of Service</FooterLink>
                    </FooterLinkItems>
                    <FooterLinkItems>
                        <FooterLinkTitle>Contact us</FooterLinkTitle>
                            <FooterLink to ="/">Contact</FooterLink>
                            <FooterLink to ="/">Support</FooterLink>
                            <FooterLink to ="/">Destinations</FooterLink>
                            <FooterLink to ="/">Sponsorship</FooterLink>
                    </FooterLinkItems>
                </FooterLinkWrapper>
                <FooterLinkWrapper>
                    <FooterLinkItems>
                        <FooterLinkTitle>Videos</FooterLinkTitle>
                            <FooterLink to ="/">Submit Video</FooterLink>
                            <FooterLink to ="/">Ambassadors</FooterLink>
                            <FooterLink to ="/">Agency</FooterLink>
                            <FooterLink to ="/">Influencer</FooterLink>
                    </FooterLinkItems>
                    <FooterLinkItems>
                        <FooterLinkTitle>Social Media</FooterLinkTitle>
                            <FooterLink to ="/">Instagram</FooterLink>
                            <FooterLink to ="/">Facebook</FooterLink>
                            <FooterLink to ="/">Youtube</FooterLink>
                            <FooterLink to ="/">Twitter</FooterLink>
                    </FooterLinkItems>
                </FooterLinkWrapper>
            </FooterLinksContainer>
            <SocialMedia>
                <SocialMediaWrap>
                    <SocialLogo to ='/' onClick={toggleHome}>
                        dolla
                    </SocialLogo>
                    <WebsiteRights>dolla @ 2024  All rights reserved.</WebsiteRights>
                    <SocialIcons>
                        <SocialIconLink href = "/" target = "_blank" arial-label = "Facebook"><FaFacebook/></SocialIconLink>
                        <SocialIconLink href = "/" target = "_blank" arial-label = "Instagram"><FaInstagram/></SocialIconLink>
                        <SocialIconLink href = "/" target = "_blank" arial-label = "YouTube"><FaYoutube/></SocialIconLink>
                        <SocialIconLink href = "/" target = "_blank" arial-label = "Twitter"><FaTwitter/></SocialIconLink>
                        <SocialIconLink href = "/" target = "_blank" arial-label = "Linkedin"><FaLinkedin/></SocialIconLink>
                    </SocialIcons>
                </SocialMediaWrap>
            </SocialMedia>
        </FooterWrap>
    </FooterContainer>
  )
}

export default Footer