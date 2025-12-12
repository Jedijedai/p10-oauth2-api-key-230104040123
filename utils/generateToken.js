const jwt = require('jsonwebtoken');

function generateToken(user){
    return jwt.sign(
      { user_id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
}

module.exports = generateToken;
