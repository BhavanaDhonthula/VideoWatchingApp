import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const SavedVideoBgContainer = styled(Link)`
    text-decoration: none;
    color: #475569;
    display: flex;
    padding: 10px;
    margin-top: 15px;
`
export const Image = styled.img`
    height: 130px !important;
    width: 250px !important;
`

export const Para = styled.p`
    font-weight: 300;
    margin: 0px; color: ${props =>
      props.isDarkmodeEnabled ? 'white' : 'black'}
    padding: 0px;
`
export const ContentContainer = styled.div`
    margin: 0px;
    padding: 0px;
    padding-left: 15px;
`
// export const Heading = styled.h1`
// font-size: 16px;
// font-family: "Roboto";
// color: ${props => (props.isDarkmodeEnabled ? 'White' : 'black')};
// `
