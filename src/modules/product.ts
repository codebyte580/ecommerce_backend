import product from "../model/Product";

export const getAllProducts = async (req, res) => {
  try {
    const { category } = req.params;

    switch (category.toLowerCase()) {
      case "all":
        const allProducts = await product.find();
        const transformedAllProducts = allProducts.map((item) => ({
          ...item.toObject(),
          id: item._id,
        }));
        return res.json({
          message: "Fetching all products",
          category: category,
          data: transformedAllProducts,
        });

      case "men":
        const menProducts = await product.find({ category: "men" });
        const transformedMenProducts = menProducts.map((item) => ({
          ...item.toObject(),
          id: item._id,
        }));
        return res.json({
          message: "Fetching men's products",
          category: category,
          data: transformedMenProducts,
        });

      case "newest":
        const newestProducts = await product.find({ category: "newest" });
        const transformedNewestProducts = newestProducts.map((item) => ({
          ...item.toObject(),
          id: item._id,
        }));
        return res.json({
          message: "Fetching newest products",
          category: category,
          data: transformedNewestProducts,
        });

      case "popular":
        const popularProducts = await product.find({ category: "popular" });
        const transformedPopularProducts = popularProducts.map((item) => ({
          ...item.toObject(),
          id: item._id,
        }));
        return res.json({
          message: "Fetching newest products",
          category: category,
          data: transformedPopularProducts,
        });

      case "women":
        const womenProducts = await product.find({ category: "women" });
        const transformedWomenProducts = womenProducts.map((item) => ({
          ...item.toObject(),
          id: item._id,
        }));
        return res.json({
          message: "Fetching women products",
          category: category,
          data: transformedWomenProducts,
        });

      default:
        return res.status(404).json({
          message: `Category '${category}' not found`,
        });
    }
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
