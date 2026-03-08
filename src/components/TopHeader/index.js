import Cookies from 'js-cookie'
import {FiSun} from 'react-icons/fi'
import {FaMoon} from 'react-icons/fa'
import {withRouter, Link} from 'react-router-dom'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import DarkmodeContext from '../../context/DarkmodeContext'

import {
  TopHeaderBgContainer,
  LogoContainer,
  Image,
  ActivitiesContainer,
  ProfileImg,
  LogoutBtn,
  ThemeToggleIconBtn,
  GlobalStyles,
  BtnsContainer,
  CancelBtn,
  ConfirmBtn,
  LogoutContainer,
} from './styledComponents'

const TopHeader = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <DarkmodeContext.Consumer>
      {value => {
        const {isDarkmodeEnabled, toggleDarkmode} = value

        const onClickToggleMode = () => {
          toggleDarkmode()
        }

        return (
          <>
            <GlobalStyles />
            <TopHeaderBgContainer isDarkmodeEnabled={isDarkmodeEnabled}>
              <LogoContainer>
                <Link to="/">
                  <Image
                    alt="website logo"
                    src={
                      isDarkmodeEnabled
                        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                    }
                  />
                </Link>
              </LogoContainer>

              <ActivitiesContainer>
                <ThemeToggleIconBtn
                  data-testid="theme"
                  isDarkmodeEnabled={isDarkmodeEnabled}
                  onClick={onClickToggleMode}
                >
                  {isDarkmodeEnabled ? (
                    <FiSun size={20} />
                  ) : (
                    <FaMoon size={20} />
                  )}
                </ThemeToggleIconBtn>
                <ProfileImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />

                <div>
                  <Popup
                    trigger={<LogoutBtn>Logout</LogoutBtn>}
                    modal
                    position="bottom-center"
                  >
                    {close => (
                      <>
                        <LogoutContainer isDarkmodeEnabled={isDarkmodeEnabled}>
                          <p>Are you sure, you want to logout</p>
                          <BtnsContainer>
                            <CancelBtn type="button" onClick={() => close()}>
                              Cancel
                            </CancelBtn>
                            <ConfirmBtn type="button" onClick={onClickLogout}>
                              Confirm
                            </ConfirmBtn>
                          </BtnsContainer>
                        </LogoutContainer>
                      </>
                    )}
                  </Popup>
                </div>
              </ActivitiesContainer>
            </TopHeaderBgContainer>
          </>
        )
      }}
    </DarkmodeContext.Consumer>
  )
}

export default withRouter(TopHeader)
