import Growth from "../models/Growth.js";

export const addGrowth = async (req, res) => {
  try {
    const record = await Growth.create(req.body);
    res.json({ success: true, record });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getGrowthByChild = async (req, res) => {
  try {
    const list = await Growth.find({ child: req.params.childId }).sort("createdAt");
    res.json({ success: true, growth: list });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateGrowth = async (req, res) => {
  try {
    const updated = await Growth.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
