import styled from 'styled-components'

export const VideoDetailsBgContainer = styled.div`
padding: 5px;
font-family:"Roboto";
width:100vw;
height: 100vh;
overflow: auto;
background-color: ${props => (props.isDarkmodeEnabled ? '#0f0f0f' : ' #f9f9f9')}
`
export const VideoContainer = styled.div`
margin: 10px;
`

export const VideoTitle = styled.p`
color: ${props => (props.isDarkmodeEnabled ? '#64748b' : '#231f20')}`

export const ViewsPublishLikesSaveContainer = styled.div`
    display: flex;
    justify-content: space-between;
    padding: 8px 15px;
`

export const MiniDetails = styled.p`
margin-top: 10px;
padding: 5px;
color: ${props => (props.isDarkmodeEnabled ? '#64748b' : '#231f20')}`

export const ViewsTimeContainer = styled.div`
display: flex;
gap:8px;`

export const LikesSaveContainer = styled(ViewsTimeContainer)`
align-items: center;
color: ${props => (props.isDarkmodeEnabled ? '#64748b' : '#231f20')}
`
export const SideBarVideoDetailsContainer = styled.div`
    display:flex;
`
export const VideoBgContainer = styled.div``

export const LikeBtn = styled.button`
cursor: pointer;
border:none;
background-color: transparent;
color: ${props => (props.isActiveLike ? '#2563eb' : '#64748b')}
`

export const DislikeBtn = styled(LikeBtn)`
    color : ${props => (props.isActiveDislike ? '#2563eb' : '#64748b')}
`

export const SaveBtn = styled(LikeBtn)`
    color: ${props => (props.isSaved ? '#2563eb' : '#64748b')}
`

export const ChannelDetailsContainer = styled.div`
color: ${props => (props.isDarkmodeEnabled ? '#64748b' : '#231f20')}`

export const LogoNameSubsContainer = styled.div` 
display: flex;
 align-items: center;`

export const NameSubsContainer = styled.div`
margin: 0px;
padding-left:18px;
color: ${props => (props.isDarkmodeEnabled ? '#64748b' : '#231f20')}
padding: 0px;`

export const Logo = styled.img`
height: 40px;
width: 40px;
margin: 10px;
border-radius: 50px;
`
export const FailureView = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 25px;
  color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
  background-color: transparent;
`
export const Button = styled.button`
  border-radius: 5px;
  padding: 8px 10px;
  background-color: #4f46e5;
  color: white;
  font-weight: 600;
`
