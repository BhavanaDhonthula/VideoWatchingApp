import styled from 'styled-components'

export const SavedVideosContentBgContainer = styled.div`
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#0f0f0f' : '#f9f9f9'};
    width: 100%;
   
`

export const NoVideos = styled.div`
  display: flex;
   height: 90vh;
  flex-direction: column;
  gap: 15px;
  justify-content: center;
  align-items: center;
  color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
`
export const Heading = styled.h1`
  color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
`
