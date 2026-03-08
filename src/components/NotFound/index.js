import {NotFoundBgContainer} from './styledComponents'
import DarkmodeContext from '../../context/DarkmodeContext'

const NotFound = () => (
  <DarkmodeContext.Consumer>
    {value => {
      const {isDarkmodeEnabled} = value

      return (
        <NotFoundBgContainer>
          <img
            width="25%"
            src={
              isDarkmodeEnabled
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
            }
            alt="not found"
          />

          <h1>Page Not Found</h1>
          <p>We are sorry, the page you requested could not be found.</p>
        </NotFoundBgContainer>
      )
    }}
  </DarkmodeContext.Consumer>
)

export default NotFound
