import {withRouter} from 'react-router-dom'
import {Component} from 'react'
import {FaSearch} from 'react-icons/fa'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {
  HomeContentBgContainer,
  HomeBannerContainer,
  LogoAndCloseContainer,
  Image,
  CloseBtn,
  Caption,
  GetItNowBtn,
  SearchBarContainer,
  InputField,
  SearchButton,
  HomeVideosContainer,
  LoaderContainer,
  NoSearchResultsViewBgContainer,
  FailureView,
} from './styledComponents'
import DarkmodeContext from '../../context/DarkmodeContext'
import VideoItem from '../VideoItem'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class HomeContentContainer extends Component {
  state = {
    homeVideosList: [],
    apiStatus: apiStatusConstants.initial,
    showBanner: true,
    searchValue: '',
  }

  componentDidMount() {
    this.getHomeVideos()
  }

  getHomeVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchValue} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${searchValue}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    console.log(data.videos)

    const updatedData = data.videos?.map(eachVideo => ({
      id: eachVideo.id,
      title: eachVideo.title,
      thumbnailUrl: eachVideo.thumbnail_url,
      channel: eachVideo.channel,
      viewCount: eachVideo.view_count,
      publishedAt: eachVideo.published_at,
    }))

    if (response.ok === true) {
      this.setState({
        homeVideosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  updateSearchValue = e => {
    this.setState({searchValue: e.target.value.toLowerCase()})
  }

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </LoaderContainer>
  )

  renderNoResultsView = () => (
    <DarkmodeContext.Consumer>
      {value => {
        const {isDarkmodeEnabled} = value
        return (
          <NoSearchResultsViewBgContainer isDarkmodeEnabled={isDarkmodeEnabled}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
              width="20%"
            />
            <h1>No Search Results Found</h1>
            <p>Try different key words or remove search filter</p>
            <button type="button" onClick={this.getHomeVideos}>
              Retry
            </button>
          </NoSearchResultsViewBgContainer>
        )
      }}
    </DarkmodeContext.Consumer>
  )

  renderSuccesView = () => {
    const {homeVideosList, showBanner} = this.state
    console.log(homeVideosList)
    return (
      <HomeVideosContainer showBanner={showBanner} as="ul">
        {homeVideosList.length === 0
          ? this.renderNoResultsView()
          : homeVideosList?.map(eachVideo => (
              <VideoItem videoDetails={eachVideo} key={eachVideo.id} />
            ))}
      </HomeVideosContainer>
    )
  }

  renderFailureView = () => (
    <DarkmodeContext.Consumer>
      {value => {
        const {isDarkmodeEnabled} = value
        return (
          <FailureView isDarkmodeEnabled={isDarkmodeEnabled}>
            <img
              src={
                isDarkmodeEnabled
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
              width="20%"
            />
            <h1>Oops! Something Went Wrong</h1>
            <p>
              We are having some trouble completing your request. Please try
              again.
            </p>
            <button type="button" onClick={this.getHomeVideos}>
              Retry
            </button>
          </FailureView>
        )
      }}
    </DarkmodeContext.Consumer>
  )

  renderHomeVideos = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()

      case apiStatusConstants.success:
        return this.renderSuccesView()

      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <DarkmodeContext.Consumer>
        {value => {
          const {isDarkmodeEnabled} = value
          const {showBanner, searchValue} = this.state

          const removeBanner = () => {
            this.setState({showBanner: false})
          }

          return (
            <HomeContentBgContainer isDarkmodeEnabled={isDarkmodeEnabled}>
              {showBanner ? (
                <HomeBannerContainer data-testid="banner">
                  <LogoAndCloseContainer>
                    <Image
                      alt="nxt watch logo"
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                    />
                    <CloseBtn data-testid="close" onClick={removeBanner}>
                      X
                    </CloseBtn>
                  </LogoAndCloseContainer>

                  <Caption>
                    Buy Nxt Watch Premium prepaid plans with UPI
                  </Caption>
                  <GetItNowBtn>GET IT NOW</GetItNowBtn>
                </HomeBannerContainer>
              ) : null}
              <SearchBarContainer>
                <InputField
                  type="search"
                  value={searchValue}
                  placeholder="Search"
                  isDarkmodeEnabled={isDarkmodeEnabled}
                  onChange={this.updateSearchValue}
                />
                <SearchButton
                  type="button"
                  data-testid="searchButton"
                  onClick={() => this.getHomeVideos()}
                >
                  <FaSearch size={15} />
                </SearchButton>
              </SearchBarContainer>

              <div>{this.renderHomeVideos()}</div>
            </HomeContentBgContainer>
          )
        }}
      </DarkmodeContext.Consumer>
    )
  }
}

export default withRouter(HomeContentContainer)
