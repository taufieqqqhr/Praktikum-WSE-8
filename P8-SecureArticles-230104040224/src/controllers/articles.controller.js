import Article from "../models/article.model.js";
import { successResponse } from "../utils/response.js";

const getArticles = async (req, res, next) => {
  try {
    const articles = await Article.find();

    return successResponse(
      res,
      {
        results: articles,
      },
      "Articles fetched successfully"
    );
  } catch (error) {
    next(error);
  }
};

const createArticle = async (req, res, next) => {
  try {
    const { title, content, author, isPublished } = req.body;

    const article = await Article.create({
      title,
      content,
      author,
      isPublished,
    });

    return successResponse(
      res,
      article,
      "Article created successfully",
      201
    );
  } catch (error) {
    next(error);
  }
};

const updateArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, author, isPublished } = req.body;

    const article = await Article.findByIdAndUpdate(
      id,
      { title, content, author, isPublished },
      { new: true, runValidators: true }
    );

    if (!article) {
      const error = new Error("Article not found");
      error.statusCode = 404;
      throw error;
    }

    return successResponse(
      res,
      article,
      "Article updated successfully"
    );
  } catch (error) {
    next(error);
  }
};

const deleteArticle = async (req, res, next) => {
  try {
    const { id } = req.params;

    const article = await Article.findByIdAndDelete(id);

    if (!article) {
      const error = new Error("Article not found");
      error.statusCode = 404;
      throw error;
    }

    return successResponse(
      res,
      null,
      "Article deleted successfully"
    );
  } catch (error) {
    next(error);
  }
};

export {
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle,
};