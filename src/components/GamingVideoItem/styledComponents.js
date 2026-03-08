import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const GamingVideoBgContainer = styled(Link)`
    text-decoration: none;
    color: #475569;
    margin-top: 15px;
    display:flex;
    flex-direction:column;
    
`
export const Image = styled.img`
    height: 250px;
  
`

export const Para = styled.p`
    font-weight: ${props => (props.bold ? 600 : 300)}
    margin: 0px;
    padding: 0px;
`
