module.exports = function(roles) {
  return function(req, res, next) {
    // Check if user role is in allowed roles
    if (roles.includes(req.user.role)) {
      next();
    } else {
      res.status(403).json({ msg: 'Access denied: insufficient permissions' });
    }
  };
};
