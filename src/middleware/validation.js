const { body, param, query, validationResult } = require('express-validator')


const handleValidation = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }
  next()
}

const validateTripsSearch = [
  query('origin').isLength({ min: 3, max: 3 }).isAlpha().toUpperCase(),
  query('destination').isLength({ min: 3, max: 3 }).isAlpha().toUpperCase(),
  query('sort_by').optional().isIn(['fastest', 'cheapest']),
  handleValidation
]

const validateSaveTrip = [
  body('trip_id').isUUID(),
  body('notes').optional().isString().isLength({ max: 500 }),
  handleValidation
]

const validateDeleteTrip = [
  param('id').isInt({ min: 1 }),
  handleValidation
]

module.exports = {
  validateTripsSearch,
  validateSaveTrip,
  validateDeleteTrip
}