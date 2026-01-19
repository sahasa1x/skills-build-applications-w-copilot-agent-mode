import React from 'react';

function Home() {
  return (
    <div className="row">
      <div className="col-md-8">
        <h1>Welcome to Octofit Tracker</h1>
        <p className="lead">Track your fitness activities and compete with your team!</p>
        
        <div className="row mt-5">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Log Activities</h5>
                <p className="card-text">Track your workouts, runs, and fitness activities.</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Join Teams</h5>
                <p className="card-text">Create or join teams to compete on the leaderboard.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="row mt-3">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Compete</h5>
                <p className="card-text">Check the leaderboard and see how you rank.</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Get Suggestions</h5>
                <p className="card-text">Receive personalized workout recommendations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="col-md-4">
        <div className="card bg-light">
          <div className="card-body">
            <h5 className="card-title">Quick Stats</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <strong>Activities This Week:</strong> 0
              </li>
              <li className="mb-2">
                <strong>Total Distance:</strong> 0 km
              </li>
              <li className="mb-2">
                <strong>Leaderboard Rank:</strong> -
              </li>
              <li>
                <strong>Team:</strong> None
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
