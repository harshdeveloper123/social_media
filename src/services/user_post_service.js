//all post crud operation 
const Post = require('../models/user_post_model');
const fs = require('fs');
const path = require('path')
const errorres = require('../utils/errorRes')
const createPost = async(userid,body,file)=>{
    const post = new Post({
        user : userid,
        content:body.content,
        image:file ? `/post-images/${file.filename}` : null,
    }) 

    return await post.save();
}


//read operation to get all post  (applied pagination)
const getallpostsservice = async({page,limit})=>{
  const skip = (page-1) *limit;

  const posts = await Post.find({isDeleted:false})
  .sort({createdAt : -1})
  .skip(skip)
  .limit(limit)
  .populate("user","username email")

  const totalPosts = await Post.countDocuments({isDeleted:false})

  return{
    posts,totalPosts
  }


}


//get post by id

const getPostByIdService = async (postId) => {
  const post = await Post.findOne({
    _id: postId,
    isDeleted: false
  })
    .select("_id content image createdAt updatedAt user")
    .populate({
      path: "user",
      match: { isDeleted: false },
      select: "_id username profilepic"
    });

  if (!post) {
    throw new errorres("Post not found", 404);
  }

  return post;
}


//update the post

const updatePostService = async (postId, userId, body, file) => {
  const post = await Post.findOne({
    _id: postId,
    isDeleted: false,
  });

  if (!post) {
    throw new Error("Post not found");
  }

  // ownership check
  if (post.user.toString() !== userId) {
    throw new Error("You are not allowed to update this post");
  }

  // update content
  if (body.content) {
    post.content = body.content;
  }

  // update image
  if (file) {
    // delete old image
    if (post.image) {
      const oldPath = path.join(
        __dirname,
        "../../public",
        post.image
      );
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    post.image = `/post-images/${file.filename}`;
  }

  return await post.save();
};


//delete post 
const deletePostService = async (postId, userId) => {
  const post = await Post.findOne({
    _id: postId,
    isDeleted: false,
  });

  if (!post) {
    throw new Error("Post not found");
  }

  // ownership check
  if (post.user.toString() !== userId) {
    throw new Error("You are not allowed to delete this post");
  }

  post.isDeleted = true;
  return await post.save();
};

module.exports = {
  updatePostService,createPost,deletePostService,getallpostsservice,getPostByIdService
};


