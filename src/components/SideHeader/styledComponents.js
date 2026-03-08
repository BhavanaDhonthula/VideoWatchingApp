import styled, {createGlobalStyle} from 'styled-components'
import {Link} from 'react-router-dom'

export const GlobalStyle = createGlobalStyle`
    body {
        margin: 0px;
        padding: 0px;
    }
`

export const SideHeaderBgContainer = styled.div`
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#313131' : '#f9f9f9'};
    display: flex;
    width: 18vw;
    flex-direction: column;
    height: 90vh;
    justify-content: space-between;
`
export const LinksContainer = styled.div`
    padding: 15px 10px;
`

export const ContactUsContainer = styled.div`
    padding: 15px 10px;
`

export const List = styled.li`
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 15px;
    color: black;
    font-weight: 500;
    color: ${props => (props.isDarkmodeEnabled ? 'white' : '#475569')};
`

export const StyledLink = styled(Link)`
    text-decoration: none;
`

export const Icon = styled.i``

export const Heading = styled.h1`
    font-size: 18px;
    font-family: "Roboto";
    font-weight: 600;
    color: ${props => (props.isDarkmodeEnabled ? 'white' : '#475569')};
`

export const SocialMediaIconsContainer = styled.div`
    display: flex;
    gap: 8px;
`

export const SocialImg = styled.img`
    height: 28px;
    margin: 8px 0px;
`

export const Caption = styled.p`
color: ${props => (props.isDarkmodeEnabled ? 'white' : '#475569')};
font-weight: 500;
font-size: 13px;
font-family: "Roboto";

`
