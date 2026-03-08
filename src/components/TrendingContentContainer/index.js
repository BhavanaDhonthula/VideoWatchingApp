import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import DarkmodeContext from '../../context/DarkmodeContext'
import TrendingVideoItem from '../TrendingVideoItem'

import {TrendingContentBgContainer} from './styledComponents'

const TrendingContentContainer = () => {
  const [trendingVideosData, setTrendingVideosData] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const jwtToken = Cookies.get('jwt_token')

  const responseObj = jsonObj => ({
    id: jsonObj.id,
    title: jsonObj.title,
    thumbnailUrl: jsonObj.thumbnail_url,
    channel: jsonObj.channel,
    viewCount: jsonObj.view_count,
    publishedAt: jsonObj.published_at,
  })

  const getTrendingVideos = async () => {
    setIsLoading(true)
    const url = 'https://apis.ccbp.in/videos/trending'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      const updatedData = data.videos.map(eachObj => responseObj(eachObj))
      setTrendingVideosData(updatedData)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getTrendingVideos()
  }, [])

  return (
    <DarkmodeContext.Consumer>
      {value => {
        const {isDarkmodeEnabled} = value

        return (
          <TrendingContentBgContainer isDarkmodeEnabled={isDarkmodeEnabled}>
            {isLoading ? (
              <div data-testid="loader">
                <Loader
                  type="ThreeDots"
                  color="#ffffff"
                  height="50"
                  width="50"
                />
              </div>
            ) : (
              <ul type="none">
                {trendingVideosData.map(eachVideo => (
                  <TrendingVideoItem
                    key={eachVideo.id}
                    videoDetails={eachVideo}
                  />
                ))}
              </ul>
            )}
          </TrendingContentBgContainer>
        )
      }}
    </DarkmodeContext.Consumer>
  )
}

export default TrendingContentContainer
