import Joi from 'joi';

/**
 * Creates a middleware function that validates request data against a Joi schema.
 * @param {object} schema - An object containing Joi schemas for 'body', 'query', and/or 'params'.
 * @returns {function} Express middleware function.
 */
const validate = (schema) => (req, res, next) => {
  const validSchema = Joi.object(schema);
  const { value, error } = validSchema.validate(
    {
      body: req.body,
      query: req.query,
      params: req.params,
    },
    {
      abortEarly: false, // Return all errors
      allowUnknown: true, // Allow properties not in the schema
      stripUnknown: true, // Remove unknown properties from the validated object
    }
  );

  if (error) {
    const errorMessage = error.details.map((details) => details.message).join(', ');
    return res.status(400).json({ success: false, message: 'Validation error', details: errorMessage });
  }

  // Assign the validated and potentially transformed data back to the request object
  Object.assign(req, value);

  return next();
};

export default validate;
