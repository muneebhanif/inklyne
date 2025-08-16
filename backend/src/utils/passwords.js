import bcrypt from 'bcrypt';

const saltRounds = 10;

/**
 * Hashes a plain text password.
 * @param {string} password - The plain text password.
 * @returns {Promise<string>} The hashed password.
 */
export const hashPassword = async (password) => {
  return bcrypt.hash(password, saltRounds);
};

/**
 * Compares a plain text password with a hash.
 * @param {string} password - The plain text password.
 * @param {string} hash - The hashed password to compare against.
 * @returns {Promise<boolean>} True if the passwords match, false otherwise.
 */
export const comparePassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};
