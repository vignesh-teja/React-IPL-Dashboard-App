// Write your code here
import './index.css'
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, name, teamImageUrl} = teamDetails
  return (
    <Link to={`/team-matches/${id}`} className="nav-link">
      <li className="individual-team-card">
        <img
          src={teamImageUrl}
          className="team-thumbnail-img"
          alt={`${name}`}
        />
        <p className="team-name-m">{name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
