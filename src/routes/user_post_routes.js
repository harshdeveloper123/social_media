const express = require("express");
const router = express.Router();

const postcontroller = require("../controllers/user_post_controller");
const authMiddleware = require("../middlewares/authMiddleware");
const uploadPost = require("../utils/user_post_multer");
const validate = require("../middlewares/user_middleware");

const { createPostSchema, updatePostSchema, postIdSchema, } = require("../validators/post.validator");

router.post(
  "/",
  authMiddleware,
  uploadPost.single("image"),
  validate(createPostSchema),
  postcontroller.createPost
);

router.get('/allposts', authMiddleware, postcontroller.getallposts);
router.get('/:postId',authMiddleware,postcontroller.getPostByIdController)

router.put(
  "/:postId",
  authMiddleware,
  validate(postIdSchema, "params"),
  uploadPost.single("image"),
  validate(updatePostSchema),
  postcontroller.updatePost
);

router.delete(
  "/:postId",
  authMiddleware,
  validate(postIdSchema, "params"),
  postcontroller.deletePost
);


module.exports = router;
