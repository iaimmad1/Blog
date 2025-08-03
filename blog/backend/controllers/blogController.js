const Blog = require('../models/Blog');


exports.getAllBlogs = async (req, res) => {
  try {
   
    const { search } = req.query;
    let query = {};

    if (search) {

      query = {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { tags: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get blog by ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Invalid blog ID' });
  }
};

// Create blog
exports.createBlog = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const newBlog = new Blog({
      title,
      description,
      tags: Array.isArray(tags) ? tags : [],
    });

    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create blog' });
  }
};

// Update blog
exports.updateBlog = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (tags) updateData.tags = Array.isArray(tags) ? tags : [];

    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updatedBlog) return res.status(404).json({ message: 'Blog not found' });

    res.json(updatedBlog);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Invalid blog ID or data' });
  }
};

// Delete blog 
exports.deleteBlog = async (req, res) => {
  try {
    const deleted = await Blog.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Blog not found' });
    res.json({ message: 'Blog deleted' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Invalid blog ID' });
  }
};
