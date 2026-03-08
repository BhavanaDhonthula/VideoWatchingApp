import {AiFillHome} from 'react-icons/ai'
import {HiFire, HiOutlineSortDescending} from 'react-icons/hi'
import {GiHeartPlus} from 'react-icons/gi'
import DarkmodeContext from '../../context/DarkmodeContext'

import {
  SideHeaderBgContainer,
  LinksContainer,
  ContactUsContainer,
  List,
  Heading,
  StyledLink,
  SocialMediaIconsContainer,
  SocialImg,
  Caption,
  GlobalStyle,
} from './styledComponents'

const SideHeader = () => (
  <DarkmodeContext.Consumer>
    {value => {
      const {isDarkmodeEnabled} = value

      return (
        <>
          <GlobalStyle />

          <SideHeaderBgContainer isDarkmodeEnabled={isDarkmodeEnabled}>
            <LinksContainer as="ul">
              <StyledLink to="/">
                <List isDarkmodeEnabled={isDarkmodeEnabled}>
                  <AiFillHome />
                  <p>Home</p>
                </List>
              </StyledLink>

              <StyledLink to="/trending">
                <List isDarkmodeEnabled={isDarkmodeEnabled}>
                  <HiFire />
                  <p>Trending</p>
                </List>
              </StyledLink>

              <StyledLink to="/gaming">
                <List isDarkmodeEnabled={isDarkmodeEnabled}>
                  <GiHeartPlus />
                  <p>Gaming</p>
                </List>
              </StyledLink>

              <StyledLink to="/saved-videos">
                <List isDarkmodeEnabled={isDarkmodeEnabled}>
                  <HiOutlineSortDescending />
                  <p>Saved Videos</p>
                </List>
              </StyledLink>
            </LinksContainer>

            <ContactUsContainer>
              <Heading as="p" isDarkmodeEnabled={isDarkmodeEnabled}>
                CONTACT US
              </Heading>
              <SocialMediaIconsContainer>
                <SocialImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <SocialImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <SocialImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </SocialMediaIconsContainer>
              <Caption isDarkmodeEnabled={isDarkmodeEnabled}>
                Enjoy! Now to see your channels and recommendations!
              </Caption>
            </ContactUsContainer>
          </SideHeaderBgContainer>
        </>
      )
    }}
  </DarkmodeContext.Consumer>
)

export default SideHeader
