const Joi = require("joi");

/**
 * Create Post Validation
 */
const createPostSchema = Joi.object({
  content: Joi.string()
    .trim()
    .max(1000)
    .required()
    .messages({
      "string.empty": "Post content is required",
      "string.max": "Post content cannot exceed 1000 characters",
    }),
});

/**
 * Update Post Validation
 * (content optional because image-only update is allowed)
 */
const updatePostSchema = Joi.object({
  content: Joi.string()
    .trim()
    .max(1000)
    .optional()
    .messages({
      "string.max": "Post content cannot exceed 1000 characters",
    }),
});

/**
 * Post ID Param Validation
 */
const postIdSchema = Joi.object({
  postId: Joi.string()
    .length(24)
    .hex()
    .required()
    .messages({
      "string.length": "Invalid post ID",
      "string.hex": "Invalid post ID format",
    }),
});

module.exports = {
  createPostSchema,
  updatePostSchema,
  postIdSchema,
};
