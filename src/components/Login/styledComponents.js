import styled, {createGlobalStyle} from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  body {
  margin: 0px;
  padding: 0px;
}`

export const LogingContainer = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props =>
    props.isDarkmodeEnabled ? '#313131' : '#f9f9f9'};
`

export const FormContainer = styled.form`
  padding: 20px;
  box-shadow: 0 0 4px #7e858e;
  background-color: ${props => (props.isDarkmodeEnabled ? '#0f0f0f' : 'white')};


  @media (width < 576px) {
      width: 50%;
  }

    @media (width >= 576px) {
      width: 25%;
  }


`

export const LogoContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 10px;
  margin-bottom: 20px;
`

export const Image = styled.img`
  height: 30px;
`

export const LabelField = styled.label`
  font-size: 12px;
  font-weight: bold;
  color: ${props => (props.isDarkmodeEnabled ? 'white' : '#475569')};
  margin-bottom: 20px;
`

export const InputFieldContainer = styled.div`
  margin: 15px 0px;
`

export const InputField = styled.input`
  border: 1px solid #7e858e;
  outline: none;
  border-radius: 4px;
  padding: 10px;
  width: 100%;
  color: ${props => (props.isDarkmodeEnabled ? 'white' : 'black')};
  margin-top: 5px;
  background-color: transparent;
`

export const SubmitBtn = styled.button`
  width: 100%;
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 7px;
  padding: 10px;
  margin: 12px 0px;
  cursor: pointer;
`

export const ShowPasswordContainer = styled.div`
  display: flex;
  align-items: center;
`

export const ShowPasswordLabel = styled.label`
  font-size: 15px;
  margin-left: 8px;
  cursor: pointer;
  color: ${props => (props.isDarkmodeEnabled ? 'white' : 'Black')};
`

export const CheckboxField = styled.input`
  height: 15px;
  width: 15px;
`

export const ErrorMsg = styled.p`
  color: red;
`
