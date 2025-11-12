const TripSyncService = require('../services/tripSyncService')

const syncService = new TripSyncService()

const triggerSync = async (req, res) => {
  try {
    const result = await syncService.syncAllTrips()
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        data: {
          totalTrips: result.totalTrips,
          errorCount: result.errorCount,
          duration: result.duration
        }
      })
    } else {
      res.status(400).json({
        success: false,
        message: result.message,
        error: result.error
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Sync failed',
      error: error.message
    })
  }
}

const getSyncStatus = (req, res) => {
  const status = syncService.getStatus()
  res.json(status)
}

const terminateSync = (req, res) => {
  const result = syncService.terminateSync();
  if (result.success) {
    res.json({ success: true, message: result.message });
  } else {
    res.status(400).json({ success: false, message: result.message });
  }
}

module.exports = {
  triggerSync,
  getSyncStatus,
  terminateSync
}