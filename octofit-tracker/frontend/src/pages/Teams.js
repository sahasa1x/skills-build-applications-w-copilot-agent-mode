import React, { useState } from 'react';

function Teams() {
  const [teams, setTeams] = useState([
    { id: 1, name: 'Octopus Warriors', members: 5, totalDistance: 150 },
    { id: 2, name: 'Code Runners', members: 3, totalDistance: 95 },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name) {
      setTeams([
        ...teams,
        {
          id: teams.length + 1,
          name: formData.name,
          members: 1,
          totalDistance: 0,
        },
      ]);
      setFormData({ name: '' });
      setShowForm(false);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Teams</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Create Team'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Create New Team</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Team Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter team name"
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">
                Create Team
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="row">
        {teams.map((team) => (
          <div key={team.id} className="col-md-6 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{team.name}</h5>
                <p className="card-text">
                  <strong>Members:</strong> {team.members}
                </p>
                <p className="card-text">
                  <strong>Total Distance:</strong> {team.totalDistance} km
                </p>
                <button className="btn btn-sm btn-outline-primary">
                  Join Team
                </button>
                <button className="btn btn-sm btn-outline-secondary ms-2">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Teams;
