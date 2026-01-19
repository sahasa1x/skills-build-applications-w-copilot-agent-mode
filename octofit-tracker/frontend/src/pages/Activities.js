import React, { useState } from 'react';

function Activities() {
  const [activities, setActivities] = useState([
    { id: 1, type: 'Running', distance: 5, duration: 30, date: '2024-01-18' },
    { id: 2, type: 'Cycling', distance: 20, duration: 60, date: '2024-01-17' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    distance: '',
    duration: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.type && formData.distance && formData.duration) {
      setActivities([
        ...activities,
        {
          id: activities.length + 1,
          ...formData,
          date: new Date().toISOString().split('T')[0],
        },
      ]);
      setFormData({ type: '', distance: '', duration: '' });
      setShowForm(false);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Activities</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Log Activity'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Log New Activity</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="type" className="form-label">
                  Activity Type
                </label>
                <select
                  className="form-select"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select activity type</option>
                  <option value="Running">Running</option>
                  <option value="Cycling">Cycling</option>
                  <option value="Swimming">Swimming</option>
                  <option value="Gym">Gym</option>
                  <option value="Yoga">Yoga</option>
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="distance" className="form-label">
                  Distance (km)
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="distance"
                  name="distance"
                  value={formData.distance}
                  onChange={handleInputChange}
                  required
                  step="0.1"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="duration" className="form-label">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">
                Save Activity
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="row">
        {activities.map((activity) => (
          <div key={activity.id} className="col-md-6 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{activity.type}</h5>
                <p className="card-text">
                  <strong>Distance:</strong> {activity.distance} km
                </p>
                <p className="card-text">
                  <strong>Duration:</strong> {activity.duration} minutes
                </p>
                <p className="card-text">
                  <small className="text-muted">Date: {activity.date}</small>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Activities;
