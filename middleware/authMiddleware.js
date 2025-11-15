const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

// This function is our "security guard"
module.exports = function (req, res, next) {
  // 1. Get the token from the request header
  const authHeader = req.header('Authorization');

  // 2. Check if no token was sent
  if (!authHeader) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  // 3. Check if the token is in the correct format (e.g., "Bearer [token]")
  const tokenParts = authHeader.split(' ');
  if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
     return res.status(401).json({ message: 'Access denied. Invalid token format.' });
  }

  const token = tokenParts[1];

  // 4. Try to verify the token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 5. If successful, the user is logged in.
    // We add their user ID to the request object
    // so our routes can know *who* is making the request.
    req.user = decoded; 
    
    // 6. Tell Express to continue to the next step (the actual route)
    next(); 
    
  } catch (ex) {
    // 7. If the token is invalid (expired, wrong secret)
    res.status(400).json({ message: 'Invalid token.' });
  }
};