import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  const {
    competingTeam,
    date,
    venue,
    result,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = matchDetails
  return (
    <div className="latest-match-bg">
      <div className="latest-match-left-contents">
        <div className="cnts">
          <p className="opp-team">{competingTeam}</p>
          <p className="date">{date}</p>
          <p className="venue">{venue}</p>
          <p className="result">{result}</p>
        </div>
        <div>
          <img
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
            className="opp-team-img"
          />
        </div>
      </div>
      <hr className="mobile-only-hr" />
      <div className="latest-match-right-contents">
        <p className="head">First Innings</p>
        <p className="value">{firstInnings}</p>
        <p className="head">Second Innings</p>
        <p className="value">{secondInnings}</p>
        <p className="head">Man Of The Match</p>
        <p className="value">{manOfTheMatch}</p>
        <p className="umpires">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
