const jwt = require('jsonwebtoken');

const auth = (req, res, next) => { 
    // Bearer hbsfnkjnjknksjvnkj
  //  [Bearer, hbsfnkjnjknksjvnkj] after spliting
    try {
        const token = req.headers.authorization.split(" ")[1];

        if (!token) {
            return res.status(400).json({ message: 'Unauthorised access, token is missing' });
        }

        let decodedData;

        decodedData = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decodedData.id;

        next();
    } catch (error) {
        res.status(401).json({ message: 'Unauthorized access, invalid token', error: error.message });
    }

}

module.exports = auth;