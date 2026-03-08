import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const TrendingVideoBgContainer = styled(Link)`
    text-decoration: none;
    color: #475569;
    display: flex;
    margin-top: 15px;
`
export const Image = styled.img``

export const Para = styled.p`
    font-weight: ${props => (props.bold ? 600 : 300)}
    margin: 0px;
    padding: 0px;
`
export const ContentContainer = styled.div`
    margin: 0px;
    padding: 0px;
    padding-left: 15px;
`
