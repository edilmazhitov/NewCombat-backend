import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: 'Нет доступа' });
  }

  try {
    const decoded = jwt.verify(token, 'secret123');
    req.userId = decoded._id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Нет доступа' });
  }
};

export default authMiddleware