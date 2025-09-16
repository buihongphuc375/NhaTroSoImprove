import db from "../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 } from "uuid";
import crypto from "crypto";
import { Op } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const hashPassword = (password) =>
  bcrypt.hashSync(password, bcrypt.genSaltSync(12));

export const registerService = ({ phone, password, name, email }) =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.User.findOrCreate({
        where: { [Op.or]: [{ phone }, { email }] },
        defaults: {
          phone,
          email,
          name,
          password: hashPassword(password),
          id: v4(),
        },
      });
      resolve({
        err: response[1] ? 0 : 1,
        msg: response[1]
          ? "Đăng ký hoàn tất !"
          : "Số điện thoại hoặc Email này đã tồn tại!",
        data: response[1] ? response[0] : null,
      });
    } catch (error) {
      reject(error);
    }
  });

export const loginService = ({ phone, password }) =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.User.findOne({
        where: { phone },
        raw: true,
      });
      const isCorrectPassword =
        response && bcrypt.compareSync(password, response.password);

      if (isCorrectPassword) {
        const token = jwt.sign(
          { id: response.id, phone: response.phone, role: response.role },
          process.env.TOKEN_SECRET_KEY,
          { expiresIn: "7d" }
        );
        resolve({
          err: 0,
          msg: "Đăng nhập thành công !",
          data: {
            ...response,
            password: undefined, // Không trả về password
            access_token: token,
          },
        });
      } else {
        resolve({
          err: 1,
          msg: response
            ? "Mật khẩu không đúng !"
            : "Số điện thoại không tồn tại!",
          data: null,
        });
      }
    } catch (error) {
      reject(error);
    }
  });

export const forgotPasswordService = (email) =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.User.findOne({
        where: { email },
      });
      if (!response) {
        resolve({
          err: 1,
          msg: "Email này chưa được đăng ký",
        });
      } else {
        const resetToken = crypto.randomBytes(32).toString("hex");
        response.passwordResetToken = resetToken;
        response.passwordResetExpires = new Date() + 5 * 60 * 1000; //thời gian token: 5p
        await response.save();
        resolve({
          err: 0,
          passwordResetToken: resetToken,
          msg: "Tin nhắn đã được gửi đến email của bạn",
        });
      }
    } catch (error) {
      reject(error);
    }
  });

export const resetPasswordService = (password, token) =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.User.findOne({
        where: {
          passwordResetToken: token,
          passwordResetExpires: { [Op.gt]: new Date() },
        },
      });
      if (!response) {
        resolve({
          err: 1,
          msg: "Bạn đã hết thời hạn thay đổi mật khẩu, vui lòng thử lại!",
        });
      } else {
        response.password = hashPassword(password);
        response.passwordResetToken = null;
        response.passwordResetExpires = null;
        await response.save();
        resolve({
          err: 0,
          msg: "Đổi mật khẩu thành công",
        });
      }
    } catch (error) {
      reject(error);
    }
  });
