/**
 * Retrieves an environment variable and throws an error if it's not set.
 * @param {string} key - The name of the environment variable to retrieve
 * @returns {string} The value of the environment variable
 * @throws {Error} If the environment variable is not set or is empty
 */
export function envOrThrow(key) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable "${key}" is not set. Please ensure it is defined before running this application.`);
  }
  return value;
}
