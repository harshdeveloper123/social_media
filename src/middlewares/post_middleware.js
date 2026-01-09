const {
  createPostSchema,
  updatePostSchema,
  postIdSchema,
} = require("../validators/post.validator");

const postValidate = {
  /**
   * Validate create post
   */
  create(req, res, next) {
    const { error, value } = createPostSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Post validation error",
        errors: error.details.map((e) => e.message),
      });
    }

    req.body = value;
    next();
  },

  /**
   * Validate update post
   * params + body
   */
  update(req, res, next) {
    // validate postId
    const paramCheck = postIdSchema.validate(req.params);
    if (paramCheck.error) {
      return res.status(400).json({
        success: false,
        message: "Invalid post id",
        errors: paramCheck.error.details.map((e) => e.message),
      });
    }

    req.params = paramCheck.value;

    // validate body
    const bodyCheck = updatePostSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (bodyCheck.error) {
      return res.status(400).json({
        success: false,
        message: "Post validation error",
        errors: bodyCheck.error.details.map((e) => e.message),
      });
    }

    req.body = bodyCheck.value;
    next();
  },

  /**
   * Validate delete post
   */
  delete(req, res, next) {
    const { error, value } = postIdSchema.validate(req.params);

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Invalid post id",
        errors: error.details.map((e) => e.message),
      });
    }

    req.params = value;
    next();
  },
};

module.exports = postValidate;
