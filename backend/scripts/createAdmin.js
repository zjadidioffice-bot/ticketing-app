require("dotenv").config();

const argon2 = require("argon2");
const { sql, connectDB } = require("../config/db");

const createAdmin = async () => {
  try {
    // اتصال به دیتابیس
    await connectDB();

    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    const fullName = process.env.ADMIN_FULL_NAME;

    if (!username || !password || !fullName) {
      throw new Error("Admin environment variables are missing");
    }

    // بررسی تکراری نبودن نام کاربری
    const checkRequest = new sql.Request();

    checkRequest.input("username", sql.NVarChar(100), username);

    const existingUser = await checkRequest.query(`
            SELECT UserId
            FROM Users
            WHERE Username = @username
        `);

    if (existingUser.recordset.length > 0) {
      console.log("This username already exists.");
      return;
    }

    // هش کردن رمز عبور
    const passwordHash = await argon2.hash(password, {
      type: argon2.argon2id,
    });

    // ایجاد کاربر داخلی
    const insertRequest = new sql.Request();

    insertRequest.input("username", sql.NVarChar(100), username);

    insertRequest.input("passwordHash", sql.NVarChar(255), passwordHash);

    insertRequest.input("fullName", sql.NVarChar(200), fullName);

    insertRequest.input("userType", sql.NVarChar(20), "Internal");

    await insertRequest.query(`
    INSERT INTO Users (
        Username,
        PasswordHash,
        FullName,
        UserType,
        IsActive
    )
    VALUES (
        @username,
        @passwordHash,
        @fullName,
        @userType,
        1
    )
`);

    console.log("Initial internal user created successfully.");
  } catch (error) {
    console.error("Create Admin Error:", error);
  } finally {
    await sql.close();
  }
};

createAdmin();
