export const validateProduct = (req, res, next) => {
  const { name, price } = req.body;

  if (!name || name.length < 2) {
    return res.status(400).json({ message: "Invalid name" });
  }
  if (price === undefined || price < 0) {
    return res.status(400).json({ message: "Invalid price" });
  }
  next();
};
