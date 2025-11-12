const Trip = require('./Trip')
const SavedTrip = require('./SavedTrip')

Trip.hasMany(SavedTrip, {
  foreignKey: 'trip_id',
  as: 'savedTrips'
})

SavedTrip.belongsTo(Trip, {
  foreignKey: 'trip_id',
  as: 'trip'
})

module.exports = {
  Trip,
  SavedTrip
}