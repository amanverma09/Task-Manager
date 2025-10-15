import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const protect = async (req, res, next) => {
  try {
    let token;
    console.log("Auth Header:", req.headers.authorization);
    console.log("Token:", process.env.JWT_SECRET);

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      next();
    } else {
      return res.status(401).json({ message: "Not authorized, no token" });
    }
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZWU2Zjc1OGI3MmFmZTU5NDcxNWRkNiIsImlhdCI6MTc2MDQ2NjgwNywiZXhwIjoxNzYzMDU4ODA3fQ.rHQKxfiTzAa-gUjaijgpphF1Lk6guFx_OGZxBSJK_Vw