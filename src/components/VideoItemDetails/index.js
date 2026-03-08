import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import Loader from 'react-loader-spinner'
import {formatDistanceToNow} from 'date-fns'
import {useState, useEffect} from 'react'
import {BiDislike, BiLike} from 'react-icons/bi'
import {BsBookmarkPlus} from 'react-icons/bs'
import TopHeader from '../TopHeader'
import SideHeader from '../SideHeader'

import DarkmodeContext from '../../context/DarkmodeContext'
import SavedVideosContext from '../../context/SavedVideosContext'
import {
  VideoDetailsBgContainer,
  VideoContainer,
  FailureView,
  Button,
  VideoBgContainer,
  VideoTitle,
  LikeBtn,
  DislikeBtn,
  SaveBtn,
  ViewsPublishLikesSaveContainer,
  MiniDetails,
  ViewsTimeContainer,
  LikesSaveContainer,
  SideBarVideoDetailsContainer,
  ChannelDetailsContainer,
  LogoNameSubsContainer,
  NameSubsContainer,
  Logo,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgres: 'IN_PROGRESS',
}

const VideoItemDetails = props => {
  const [videoDetails, setVideoDetails] = useState({})
  const [channelDetails, setChannelDetails] = useState({})
  const [isActiveLike, setIsAvtiveLike] = useState(false)
  const [isActiveDislike, setIsActiveDislike] = useState(false)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const jwtToken = Cookies.get('jwt_token')

  const responseObj = jsonObj => ({
    id: jsonObj.id,
    title: jsonObj.title,
    videoUrl: jsonObj.video_url,
    thumbnailUrl: jsonObj.thumbnail_url,
    channel: jsonObj.channel,
    viewCount: jsonObj.view_count,
    publishedAt: jsonObj.published_at,
    description: jsonObj.description,
  })

  const channelObj = jsonObj => ({
    name: jsonObj.name,
    profileImageUrl: jsonObj.profile_image_url,
    subscriberCount: jsonObj.subscriber_count,
  })

  const getVideoData = async () => {
    setApiStatus(apiStatusConstants.inProgres)
    const {match} = props
    const {params} = match
    const {id} = params

    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const videoDataResponse = await fetch(url, options)
    const videoData = await videoDataResponse.json()
    console.log(videoData.video_details)

    if (videoDataResponse.ok === true) {
      const updatedData = responseObj(videoData.video_details)
      const updatedChannelDetails = channelObj(videoData.video_details.channel)
      setChannelDetails(updatedChannelDetails)
      setVideoDetails(updatedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getVideoData()
  }, [])

  const renderSuccessView = () => {
    const {id, title, videoUrl, viewCount, publishedAt, description} =
      videoDetails

    const onClickSetLike = () => {
      setIsAvtiveLike(true)
      setIsActiveDislike(false)
    }

    const onClickSetDisLike = () => {
      setIsAvtiveLike(false)
      setIsActiveDislike(true)
    }

    const {name, profileImageUrl, subscriberCount} = channelDetails

    return (
      <DarkmodeContext.Consumer>
        {value => {
          const {isDarkmodeEnabled} = value

          return (
            <VideoDetailsBgContainer
              isDarkmodeEnabled={isDarkmodeEnabled}
              data-testid="videoItemDetails"
            >
              <TopHeader />

              <SideBarVideoDetailsContainer>
                <SideHeader />
                <VideoBgContainer>
                  <VideoContainer>
                    <ReactPlayer width="80vw" url={videoUrl} controls />
                  </VideoContainer>
                  <VideoTitle isDarkmodeEnabled={isDarkmodeEnabled}>
                    {title}
                  </VideoTitle>
                  <ViewsPublishLikesSaveContainer>
                    <ViewsTimeContainer>
                      <MiniDetails isDarkmodeEnabled={isDarkmodeEnabled}>
                        {viewCount} Views
                      </MiniDetails>

                      {publishedAt && (
                        <MiniDetails isDarkmodeEnabled={isDarkmodeEnabled}>
                          {formatDistanceToNow(new Date(publishedAt))} ago
                        </MiniDetails>
                      )}
                    </ViewsTimeContainer>

                    <LikesSaveContainer isDarkmodeEnabled={isDarkmodeEnabled}>
                      <LikeBtn
                        isActiveLike={isActiveLike}
                        onClick={onClickSetLike}
                      >
                        <BiLike />
                        Like
                      </LikeBtn>

                      <DislikeBtn
                        isActiveDislike={isActiveDislike}
                        onClick={onClickSetDisLike}
                      >
                        <BiDislike /> Dislike
                      </DislikeBtn>

                      <SavedVideosContext.Consumer>
                        {savedContent => {
                          const {updateSavedVidoesList, savedVideosList} =
                            savedContent

                          const isSaved = savedVideosList.some(
                            video => video.id === id,
                          )

                          const updateSavings = () => {
                            updateSavedVidoesList(videoDetails)
                          }
                          return (
                            <SaveBtn
                              onClick={updateSavings}
                              isDarkmodeEnabled={isDarkmodeEnabled}
                              isSaved={isSaved}
                            >
                              <BsBookmarkPlus />
                              {isSaved ? 'Saved' : 'Save'}
                            </SaveBtn>
                          )
                        }}
                      </SavedVideosContext.Consumer>
                    </LikesSaveContainer>
                  </ViewsPublishLikesSaveContainer>

                  <hr width="100%" />

                  <ChannelDetailsContainer
                    isDarkmodeEnabled={isDarkmodeEnabled}
                  >
                    <LogoNameSubsContainer>
                      <Logo
                        data-testid="channel logo"
                        alt="channel logo"
                        src={profileImageUrl}
                      />
                      <NameSubsContainer isDarkmodeEnabled={isDarkmodeEnabled}>
                        <MiniDetails isDarkmodeEnabled={isDarkmodeEnabled}>
                          {name}
                        </MiniDetails>
                        <MiniDetails isDarkmodeEnabled={isDarkmodeEnabled}>
                          {subscriberCount} Subscribers
                        </MiniDetails>
                      </NameSubsContainer>
                    </LogoNameSubsContainer>
                    <MiniDetails isDarkmodeEnabled={isDarkmodeEnabled}>
                      {description}
                    </MiniDetails>
                  </ChannelDetailsContainer>
                </VideoBgContainer>
              </SideBarVideoDetailsContainer>
            </VideoDetailsBgContainer>
          )
        }}
      </DarkmodeContext.Consumer>
    )
  }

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
            <Button onClick={() => getVideoData}>Retry</Button>
          </FailureView>
        )
      }}
    </DarkmodeContext.Consumer>
  )

  // loader view and failure view need to ne asdded

  switch (apiStatus) {
    case apiStatusConstants.inProgres:
      return renderLoaderView()
    case apiStatusConstants.success:
      return renderSuccessView()
    case apiStatusConstants.failure:
      return renderFailureView()
    default:
      return null
  }
}

export default VideoItemDetails
