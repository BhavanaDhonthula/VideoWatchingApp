import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import {
  GlobalStyle,
  LogingContainer,
  FormContainer,
  LogoContainer,
  Image,
  InputFieldContainer,
  LabelField,
  InputField,
  ShowPasswordContainer,
  CheckboxField,
  ShowPasswordLabel,
  SubmitBtn,
  ErrorMsg,
} from './styledComponents'

import DarkmodeContext from '../../context/DarkmodeContext'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errMsg: '',
    showError: false,
    showPassword: false,
  }

  updateUsername = event => {
    this.setState({username: event.target.value})
  }

  updatePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errMsg => {
    this.setState({showError: true, errMsg})
  }

  onSubmitForm = async event => {
    const {username, password} = this.state
    event.preventDefault()

    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onClickShowPassword = event => {
    if (event.target.checked) {
      this.setState({showPassword: true})
    } else {
      this.setState({showPassword: false})
    }
  }

  render() {
    const {username, password, errMsg, showError, showPassword} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <DarkmodeContext.Consumer>
        {value => {
          const {isDarkmodeEnabled} = value

          return (
            <>
              <GlobalStyle />
              <LogingContainer isDarkmodeEnabled={isDarkmodeEnabled}>
                <FormContainer
                  isDarkmodeEnabled={isDarkmodeEnabled}
                  onSubmit={this.onSubmitForm}
                >
                  <LogoContainer>
                    <Image
                      src={
                        isDarkmodeEnabled
                          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                      }
                      alt="website logo"
                    />
                  </LogoContainer>
                  <InputFieldContainer>
                    <LabelField
                      isDarkmodeEnabled={isDarkmodeEnabled}
                      htmlFor="username"
                    >
                      USERNAME
                    </LabelField>
                    <br />
                    <InputField
                      isDarkmodeEnabled={isDarkmodeEnabled}
                      type="text"
                      id="username"
                      placeholder="Username"
                      value={username}
                      onChange={this.updateUsername}
                    />
                  </InputFieldContainer>
                  <InputFieldContainer>
                    <LabelField
                      isDarkmodeEnabled={isDarkmodeEnabled}
                      htmlFor="password"
                    >
                      PASSWORD
                    </LabelField>
                    <br />
                    <InputField
                      isDarkmodeEnabled={isDarkmodeEnabled}
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      placeholder="Password"
                      value={password}
                      onChange={this.updatePassword}
                    />
                  </InputFieldContainer>

                  <ShowPasswordContainer>
                    <CheckboxField
                      type="checkbox"
                      id="showPassword"
                      onClick={this.onClickShowPassword}
                    />
                    <ShowPasswordLabel
                      isDarkmodeEnabled={isDarkmodeEnabled}
                      htmlFor="showPassword"
                    >
                      Show Password
                    </ShowPasswordLabel>
                  </ShowPasswordContainer>
                  <div>
                    <SubmitBtn type="submit">Login</SubmitBtn>
                    {showError && <ErrorMsg>{errMsg}</ErrorMsg>}
                  </div>
                </FormContainer>
              </LogingContainer>
            </>
          )
        }}
      </DarkmodeContext.Consumer>
    )
  }
}

export default Login
