import styled, {createGlobalStyle} from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  body{
    margin: 0px;
    padding: 0px;
  }
`

export const TopHeaderBgContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px;
  background-color: ${props =>
    props.isDarkmodeEnabled ? '#313131' : '#f9f9f9'}
`

export const LogoContainer = styled.div`
margin: 7px 15px;`

export const LogoutBtn = styled.button`
  border: ${props =>
    props.isDarkmodeEnabled ? '1px solid white' : '1px solid #3b82f6'};
  background-color: transparent;
  border-radius: 4px;
  font-family: 'Roboto';
  padding: 5px;
  cursor: pointer;
  color: ${props => (props.isDarkmodeEnabled ? 'white' : '#3b82f6')};
`

export const Image = styled.img`
  height: 25px;
`

export const ActivitiesContainer = styled.div`
  display: flex;
  gap: 15px;
  padding: 0px 10px;
  align-items: center;
`

export const ProfileImg = styled.img`
  height: 20px;
`

export const ThemeToggleIconBtn = styled.button`
  color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
  border: none;
  background-color: transparent;
  display:flex;
  align-items: center;
`

export const LogoutContainer = styled.div`
  padding: 20px;
  display: flex;
  align-items:center;
  gap: 15px;
  flex-direction: column;
  background-color: ${props =>
    props.isDarkmodeEnabled ? '#231f20' : '#ebebeb'};
    color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
`
export const BtnsContainer = styled.div`
  display: flex;
  gap: 15px;
`
export const CancelBtn = styled.button`
padding: 6px 8px;
  border: 1px solid ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
`
export const ConfirmBtn = styled.button`
  background-color:  #3b82f6;
  color: white;
  padding: 6px 8px;
  border: 1px solid white;
`
