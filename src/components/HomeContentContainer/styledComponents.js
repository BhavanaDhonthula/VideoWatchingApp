import styled from 'styled-components'

export const HomeContentBgContainer = styled.div`
    padding: 10px;
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#181818' : '#f9f9f9'};
      overflow: auto;
      height: 90vh;
      width: 100%;
`

export const HomeBannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  height: 20vh;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center ;
  padding-left: 20px;
`

export const LogoAndCloseContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
`
export const Image = styled.img`
height: 30px;`
export const CloseBtn = styled.button`
  border: none;
  background-color: transparent;
  cursor: pointer;
`
export const Caption = styled.p`
  color : black;
`
export const GetItNowBtn = styled.button`
  background-color: transparent;
  border: 1px solid black;
  padding: 5px;
  color: black;
  border-radius: 3px;
  cursor: pointer;
`

export const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #424242;
  width: 50%;
  margin: 15px 0px;
  
`
export const InputField = styled.input`
  border:none;
  outline: none;
  width: 90%;
   padding: 8px;
   color : ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
   background-color: transparent;
`
export const SearchButton = styled.button`
width: 10%;
background-color: #d7dfe950;
 padding: 8px;
 cursor: pointer;
 border: none;
 border-left: 1px solid black;`

export const HomeVideosContainer = styled.ul`
  display: flex;
  flex-wrap: wrap;
  list-style-type: none;
  gap: 20px;
  overflow: auto;
  height: ${props => (props.showBanner ? '60vh' : '80vh')};
`
export const LoaderContainer = styled.div`
  height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const NoSearchResultsViewBgContainer = styled.div`
   height: ${props => (props.showBanner ? '40vh' : '60vh')};
   display: flex;
   justify-content: center;
   align-items: center;
   flex-direction: column;
   gap: 20px;
   color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')}
`
export const FailureView = styled(NoSearchResultsViewBgContainer)``
