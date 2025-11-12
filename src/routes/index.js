const express = require('express')
const tripsController = require('../controllers/tripsController')
const savedTripsController = require('../controllers/savedTripsController')
const syncController = require('../controllers/syncController')
const { validateTripsSearch, validateSaveTrip, validateDeleteTrip } = require('../middleware/validation')

const router = express.Router()


/**
 * @route GET /api/trips
 * @group Trips
 * @param {string} origin.query.required - 3-letter origin code
 * @param {string} destination.query.required - 3-letter destination code
 * @param {string} [sort_by] - fastest|cheapest
 * @returns {Array} 200 - List of trips
 */
router.get('/trips', validateTripsSearch, tripsController.searchTrips)

/**
 * @route POST /api/saved-trips
 * @group SavedTrips
 * @param {string} trip_id.body.required - Trip UUID
 * @param {string} [notes] - Notes
 * @returns {Object} 201 - Saved trip
 */
router.post('/saved-trips', validateSaveTrip, savedTripsController.saveTrip)

/**
 * @route GET /api/saved-trips
 * @group SavedTrips
 * @returns {Array} 200 - List of saved trips
 */
router.get('/saved-trips', savedTripsController.getSavedTrips)

/**
 * @route DELETE /api/saved-trips/:id
 * @group SavedTrips
 * @param {string} id.path.required - SavedTrip UUID
 * @returns {void} 204 - No content
 */
router.delete('/saved-trips/:id', validateDeleteTrip, savedTripsController.deleteSavedTrip)

/**
 * @route POST /api/sync/trigger
 * @group Sync
 * @returns {Object} 200 - Sync triggered
 */
router.post('/sync/trigger', syncController.triggerSync)

/**
 * @route GET /api/sync/status
 * @group Sync
 * @returns {Object} 200 - Sync status
 */
router.get('/sync/status', syncController.getSyncStatus)

/**
 * @route POST /api/sync/terminate
 * @group Sync
 * @returns {Object} 200 - Sync terminated
 */
router.post('/sync/terminate', syncController.terminateSync)

module.exports = router