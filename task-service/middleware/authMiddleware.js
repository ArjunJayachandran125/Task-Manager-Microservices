import jwt from 'jsonwebtoken';

const protect = (req,res,next) => {
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer")){
        res.status(401);
        throw new Error("No header token");
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    if(!decoded){
        res.status(401);
        throw new Error("Unauthorized access");
    }
    next();
};

export default protect;