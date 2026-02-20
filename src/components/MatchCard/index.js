// Write your code here
import './index.css'

const MatchCard = props => {
  const {rmatchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = rmatchDetails
  const matchStatusClassName = matchStatus === 'Won' ? 'active-status' : ''

  return (
    <li className="individual-match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-card-img"
      />
      <p className="m-team">{competingTeam}</p>
      <p className="m-res">{result}</p>
      <p className={`normal ${matchStatusClassName}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
