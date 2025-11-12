const express = require('express')
const tripsController = require('../controllers/tripsController')
const savedTripsController = require('../controllers/savedTripsController')
const syncController = require('../controllers/syncController')
const { validateTripsSearch, validateSaveTrip, validateDeleteTrip } = require('../middleware/validation')

const router = express.Router()

// Trip routes
router.get('/trips', validateTripsSearch, tripsController.searchTrips)

// Saved trip routes
router.post('/saved-trips', validateSaveTrip, savedTripsController.saveTrip)
router.get('/saved-trips', savedTripsController.getSavedTrips)
router.delete('/saved-trips/:id', validateDeleteTrip, savedTripsController.deleteSavedTrip)

// Sync routes (for manual testing/monitoring)

router.post('/sync/trigger', syncController.triggerSync)
router.get('/sync/status', syncController.getSyncStatus)
router.post('/sync/terminate', syncController.terminateSync)

module.exports = router