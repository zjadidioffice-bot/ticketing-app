const { sql } = require("../config/db");
const argon2 = require("argon2");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "username and password are required",
      });
    }
    const request = new sql.Request();
    request.input("username", sql.NVarChar(100), username);

    const result = await request.query(`
    select u.*,c.IsActive 
    from Users u
    left join Companies c
    on u.CompanyId=c.CompanyId
    where u.Username = @username`);

    const user = result.recordset[0];

    //بررسی اعتبار کاربر و وجود داشتن کاربر
    if (!user || !user.IsActive) {
      return res.status(401).json({
        message: "invalid username or password",
      });
    }
    //بررسی ارتباط و فعال بودن شرکت بیرونی
    if (user.UserType === "External" && (!user.CompanyId || !user.IsActive)) {
      return res.status(401).json({
        message: "invalid Company",
      });
    }

    const isPasswordValid = await argon2.verify(user.PasswordHash, password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "invalid username or password",
      });
    }

    //ساخت access token
    const token = jwt.sign(
      {
        UserType: user.UserType,
      },
      process.env.JWT_SECRET,
      {
        subject: String(user.UserId),
        expiresIn: process.env.JWT_EXPIRES_IN || "15m",
      },
    );

    return res.status(200).json({
      message: "login successfull",
      token,
      user: {
        userId: user.UserId,
        username: user.Username,
        fullName: user.FullName,
        userType: user.UserType,
        companyId: user.CompanyId,
      },
    });
  } catch (error) {
    console.error("login error", error);

    return res.status(500).json({
      message: "internal server error",
    });
  }
};

module.exports = { login };
