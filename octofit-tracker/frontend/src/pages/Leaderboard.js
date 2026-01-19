import React from 'react';

function Leaderboard() {
  const [leaderboard] = React.useState([
    { rank: 1, name: 'Alice Johnson', distance: 245, activities: 28 },
    { rank: 2, name: 'Bob Smith', distance: 198, activities: 22 },
    { rank: 3, name: 'Charlie Brown', distance: 176, activities: 19 },
    { rank: 4, name: 'Diana Prince', distance: 165, activities: 18 },
    { rank: 5, name: 'Eve Wilson', distance: 142, activities: 15 },
  ]);

  return (
    <div>
      <h1 className="mb-4">Leaderboard</h1>

      <div className="card">
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Total Distance (km)</th>
                <th>Activities</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry) => (
                <tr key={entry.rank}>
                  <td>
                    <strong>#{entry.rank}</strong>
                  </td>
                  <td>{entry.name}</td>
                  <td>{entry.distance}</td>
                  <td>{entry.activities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card bg-light">
            <div className="card-body">
              <h5 className="card-title">Your Stats</h5>
              <p className="card-text">
                <strong>Rank:</strong> -
              </p>
              <p className="card-text">
                <strong>Distance:</strong> 0 km
              </p>
              <p className="card-text">
                <strong>Activities:</strong> 0
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
