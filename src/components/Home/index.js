// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {
    iplTeamsdata: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getIPLTeamsData()
  }

  getIPLTeamsData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const updatedData = data.teams.map(each => ({
      name: each.name,
      id: each.id,
      teamImageUrl: each.team_image_url,
    }))
    this.setState({
      iplTeamsdata: updatedData,
      isLoading: false,
    })
  }

  render() {
    const {isLoading, iplTeamsdata} = this.state
    return (
      <div className="main-bg-container">
        {isLoading ? (
          <div>
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="teams-container">
            <div className="title-img-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
                alt="ipl logo"
                className="main-logo-img"
              />
              <h1 className="main-title">IPL Dashboard</h1>
            </div>
            <ul className="ipl-ul">
              {iplTeamsdata.map(eachTeam => (
                <TeamCard teamDetails={eachTeam} key={eachTeam.id} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default Home
