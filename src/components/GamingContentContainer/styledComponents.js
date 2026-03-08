import styled from 'styled-components'

export const GamingContentBgContainer = styled.div`
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#0f0f0f' : '#f9f9f9'};
      width: 100%;
      height:90vh;
      padding: 10px;
      overflow: auto;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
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
