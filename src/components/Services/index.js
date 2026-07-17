import React from 'react';
import Icon1 from '../../images/svg-11.svg';
import Icon2 from '../../images/svg-13.svg';
import Icon3 from '../../images/svg-14.svg';
import { ServicesContainer, ServicesH1, ServicesWrapper, ServicesCard, ServicesIcon, ServicesH2, ServicesP } from './ServicesElements';



const Services = () => {
  return (
    <ServicesContainer id = "services">
        <ServicesH1>Our Services</ServicesH1>
        <ServicesWrapper>
            <ServicesCard>
                <ServicesIcon src = {Icon1} />
                <ServicesH2>Reduce expenses</ServicesH2>
                <ServicesP>We help reduce your fess and increase your overall revenue.</ServicesP>
            </ServicesCard>
            <ServicesCard>
                <ServicesIcon src = {Icon2} />
                <ServicesH2>Virtual offices</ServicesH2>
                <ServicesP>You can access oue platform online anywhere in the world.</ServicesP>
            </ServicesCard>
            <ServicesCard>
                <ServicesIcon src = {Icon3} />
                <ServicesH2>Premium benefits </ServicesH2>
                <ServicesP>Unlock our special membership card that return 5% cash back.</ServicesP>
            </ServicesCard>
        </ServicesWrapper>
    </ServicesContainer>
  )
}

export default Services