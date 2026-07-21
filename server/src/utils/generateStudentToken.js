const jwt = require("jsonwebtoken");

const generateStudentToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

module.exports = generateStudentToken;