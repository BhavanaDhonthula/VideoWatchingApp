import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const List = styled.li``

export const ThumbnailImg = styled.img`
    max-height: 150px;
   
`

export const StyledLink = styled(Link)`
    text-decoration: none;
`

export const ProfileAndTitleContainer = styled.div`
    display: flex;
    align-items: center;
`
export const Profile = styled.img`
    height: 20px;
    width: 20px;
    margin-right: 5px;
`

export const TitleAndChannelName = styled.p`
max-width: 150px;
margin: 0px;
padding: 0px;
margin-top: 4px;
color:  #475569;
`

export const ViewsAndPublishContainer = styled(ProfileAndTitleContainer)``
