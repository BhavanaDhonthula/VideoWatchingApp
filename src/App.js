import {Switch, Route, Redirect} from 'react-router-dom'
import {Component} from 'react'

import DarkmodeContext from './context/DarkmodeContext'
import SavedVideosContext from './context/SavedVideosContext'
import './App.css'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'

// Replace your code here
class App extends Component {
  state = {isDarkmodeEnabled: false, savedVideosList: []}

  toggleDarkmode = () => {
    this.setState(prevState => ({
      isDarkmodeEnabled: !prevState.isDarkmodeEnabled,
    }))
  }

  updateSavedVidoesList = savedVideoItem => {
    const {savedVideosList} = this.state

    const isAlreadySaved = savedVideosList.some(
      video => video.id === savedVideoItem.id,
    )

    if (isAlreadySaved) {
      this.setState({
        savedVideosList: savedVideosList.filter(
          eachVideo => eachVideo.id !== savedVideoItem.id,
        ),
      })
    } else {
      this.setState(prevState => ({
        savedVideosList: [...prevState.savedVideosList, savedVideoItem],
      }))
    }
  }

  render() {
    const {isDarkmodeEnabled, savedVideosList} = this.state
    return (
      <DarkmodeContext.Provider
        value={{
          isDarkmodeEnabled,
          toggleDarkmode: this.toggleDarkmode,
        }}
      >
        <SavedVideosContext.Provider
          value={{
            savedVideosList,
            updateSavedVidoesList: this.updateSavedVidoesList,
          }}
        >
          <Switch>
            <Route exact path='/login' component={Login} />
            <ProtectedRoute exact path='/' component={Home} />
            <ProtectedRoute exact path='/trending' component={Trending} />
            <ProtectedRoute exact path='/gaming' component={Gaming} />

            <ProtectedRoute
              exact
              path='/videos/:id'
              component={VideoItemDetails}
            />
            <ProtectedRoute
              exact
              path='/saved-videos'
              component={SavedVideos}
            />

            <Route exact path='/bad-path' component={NotFound} />
            <Redirect to='/bad-path' />
          </Switch>
        </SavedVideosContext.Provider>
      </DarkmodeContext.Provider>
    )
  }
}

export default App
