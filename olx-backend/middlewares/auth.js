import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    // console.log("Token:", token);

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Store the full user object, without the password
    req.user = await User.findById(decoded.userId).select('-password');

    if (!req.user) {
      return res.status(404).json({ error: 'User not found' });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export default protect;
