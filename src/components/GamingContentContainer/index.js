import {useEffect, useState} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import DarkmodeContext from '../../context/DarkmodeContext'
import GamingVideoItem from '../GamingVideoItem'

import {GamingContentBgContainer, FailureView, Button} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const GamingContentContainer = () => {
  const [gamingVideosData, setGamingVideosData] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const jwtToken = Cookies.get('jwt_token')

  const responseObj = jsonObj => ({
    id: jsonObj.id,
    title: jsonObj.title,
    thumbnailUrl: jsonObj.thumbnail_url,
    viewCount: jsonObj.view_count,
  })

  const getGamingVideos = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      const updatedData = data.videos?.map(eachObj => responseObj(eachObj))
      setGamingVideosData(updatedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getGamingVideos()
  }, [])

  const renderLoaderView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  const renderFailureView = () => (
    <DarkmodeContext.Consumer>
      {value => {
        const {isDarkmodeEnabled} = value

        return (
          <FailureView>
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
              We are having some trouble completing yourrequest. Please try
              again.
            </p>
            <Button onClick={() => getGamingVideos()}>Retry</Button>
          </FailureView>
        )
      }}
    </DarkmodeContext.Consumer>
  )

  const renderSuccessView = () => (
    <GamingContentBgContainer>
      {gamingVideosData?.map(eachVideo => (
        <GamingVideoItem key={eachVideo.id} videoDetails={eachVideo} />
      ))}
    </GamingContentBgContainer>
  )

  switch (apiStatus) {
    case apiStatusConstants.inProgress:
      return renderLoaderView()
    case apiStatusConstants.success:
      return renderSuccessView()
    case apiStatusConstants.failure:
      return renderFailureView()
    default:
      return null
  }
}

export default GamingContentContainer
