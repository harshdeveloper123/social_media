//handles req,res related to post crud
//let's go
const postservice = require('../services/user_post_service');

const createPost  = async(req,res)=>{
    try{
        const post  = await postservice.createPost(
            req.user.id,
            req.body,
            req.file
        );
        res.status(200).json({
            message:"Successfully posted",
            success:true,
            post
        });

    }
    catch(error){
        res.status(400).json({
            message:error.message,
            success: false
        })
    }
}

//get all post controller through pagination
const getallposts = async(req,res)=>{
  try{
    const page = Math.max(parseInt(req.query.page) || 1,1)
    const limit = Math.max(parseInt(req.query.limit) || 2,1)
    
    const {posts,totalposts} = await postservice.getallpostsservice({
      page,limit
    });
    res.status(200).json({
      success : true,
      page,
      limit,
      totalposts,
      posts
    })
  }
catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch posts",
      error: error.message
    });
  }
}


//get post by id
const getPostByIdController = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await postservice.getPostByIdService(postId);

    return res.status(200).json({
      success: true,
      message: "Post fetched successfully",
      data: post
    });

  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
};

//update post controller

const updatePost = async (req, res) => {
  try {
    const updatedPost = await postservice.updatePostService(
      req.params.postId,
      req.user.id,
      req.body,
      req.file
    );

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


//delete controller
const deletePost = async (req, res) => {
  try {
    await postservice.deletePostService(
      req.params.postId,
      req.user.id
    );

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {createPost,updatePost,deletePost,getallposts,getPostByIdController};