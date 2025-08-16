import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

/**
 * Generates a JWT access token.
 * @param {object} payload - The payload to include in the token.
 * @returns {string} The generated access token.
 */
export const generateAccessToken = (payload) => {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.accessExpiresIn,
  });
};

/**
 * Generates a JWT refresh token.
 * @param {object} payload - The payload to include in the token.
 * @returns {string} The generated refresh token.
 */
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn,
  });
};

/**
 * Verifies a JWT access token.
 * @param {string} token - The access token to verify.
 * @returns {object | null} The decoded payload if valid, otherwise null.
 */
export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    return null;
  }
};

/**
 * Verifies a JWT refresh token.
 * @param {string} token - The refresh token to verify.
 * @returns {object | null} The decoded payload if valid, otherwise null.
 */
export const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.refreshSecret);
  } catch (error) {
    return null;
  }
};
