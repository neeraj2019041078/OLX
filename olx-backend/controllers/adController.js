import Ad from '../models/Ad.js';

export const createProduct = async (req, res) => {

  try {

    const seller = req.user._id;
    const { title, description, price, category, location } = req.body;
   

    if (!title || !description || !price) {
      return res.status(400).json({ message: "Title, description, and price are required." });
    }

    let imageData = [];
    if (req.files && req.files.length > 0) {
      imageData = req.files.map(f => ({
        public_id: f.filename || f.path.split("/").pop().split(".")[0],
        url: f.path || f.secure_url || f.url,
      }));
    }

    const product = new Ad({
      title,
      description,
      price,
      category,
      location,
      images: imageData,
      seller,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


export const getProducts = async (req, res) => {
  try {
    const { q, category, min, max, page = 1, limit = 12 } = req.query;
    const filter = {};

    if (q) filter.title = { $regex: q, $options: "i" };
    if (category) filter.category = { $regex: category, $options: "i" };
    if (min || max) filter.price = {};
    if (min) filter.price.$gte = Number(min);
    if (max) filter.price.$lte = Number(max);

    const skip = (Number(page) - 1) * Number(limit);
    const products = await Ad.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate("seller", "name email phone avatar");

    const total = await Ad.countDocuments(filter);

    res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Ad.findById(req.params.id).populate("seller", "name email phone avatar");
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const buyProduct = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);

    if (!ad) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Can't buy own product
    if (ad.seller.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot buy your own product" });
    }

    // Can't buy if already sold
    if (ad.status === "sold") {
      return res.status(400).json({ message: "This product is already sold" });
    }

    ad.status = "sold";
    await ad.save();

    res.json({ message: "Product purchased successfully", ad });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete own product
export const deleteProduct = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id);

    if (!ad) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Only seller can delete
    if (ad.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own product" });
    }

    await ad.deleteOne();

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};