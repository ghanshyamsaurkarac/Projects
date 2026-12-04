// middleware/roleMiddleware.js

// This middleware must be used AFTER authMiddleware
// because authMiddleware is what attaches req.user to the request
module.exports = function (req, res, next) {
  // Check if the authenticated user has the 'admin' role
  if (req.user && req.user.role === 'admin') {
    next(); // User is admin, allow them to proceed to the route handler
  } else {
    // User is not an admin
    res.status(403).json({ message: 'Access denied. Admin privileges required.' });
  }
};