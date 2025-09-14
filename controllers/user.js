import user from "../model/user.mjs";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
};

export const register = async (req, res) => {
  const { email, password } = req.body;

  if ((!email, !password)) {
    return res.status(400).json({
      success: false,
      error: "No e``mail or password found",
    });
  }
  if (!validator.isStrongPassword(password)) {
    return res
      .status(400)
      .json({ success: false, error: "enter strong password" });
  }
  if (!validator.isEmail(email)) {
    return res
      .status(400)
      .json({ success: false, error: "enter correct email" });
  }

  try {
    const userexist = await user.findOne({ email });

    if (userexist) {
      return res.status(400).json({
        success: false,
        error: "enter this already sign in",
      });
    }
    const solt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, solt);

    const saveduser = await new user({
      email,
      password: hashedpassword,
    }).save();

    const token = generateToken(saveduser._id);

    res.status(200).json({
      success: true,
      data: {
        user: saveduser,
        token,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};




// log in 




export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: "enter email and password",
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      error: "enter valid email",
    });
  }

  try {
    const userexist = await user.findOne({ email });

    if (!userexist) {
      return res.status(400).json({
        success: false,
        error: "this is current the same email",
      });
    }

    const ismatch = await bcrypt.compare(password, userexist.password);
    if (!ismatch) {
      return res.status(400).json({
        success: false,
        error: "enter correct password",
      });
    }
    const token = generateToken(userexist._id);
    res.status(200).json({
      success: true,
      data: {
        user: userexist,
        token,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error,
    });
  }
};
