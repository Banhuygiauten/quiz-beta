import User from "../model/User.model.js";
import Play from "../model/Play.model.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    console.error("Error in getUsers:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User không tồn tại" });

    res.status(200).json(user);
  } catch (error) {
    console.error("Error in getUserById:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { userName, email, role, password } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User không tồn tại" });

    if (
      req.user.role !== "admin" &&
      req.user._id.toString() !== user._id.toString()
    ) {
      return res
        .status(403)
        .json({ message: "Không có quyền cập nhật user này" });
    }

    if (userName) user.userName = userName;
    if (email) user.email = email;
    if (role && req.user.role === "admin") user.role = role;
    if (password) user.password = password;

    await user.save();

    res.status(200).json({
      _id: user._id,
      userName: user.userName,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Error in updateUser:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Chỉ admin mới có quyền xóa user" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User không tồn tại" });

    await user.deleteOne();

    res.status(200).json({ message: "Xóa user thành công" });
  } catch (error) {
    console.error("Error in deleteUser:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export const getTopPlayers = async (req, res) => {
  try {
    const topPlayers = await Play.aggregate([
      {
        $group: {
          _id: "$userId",
          totalPoints: { $sum: "$score" }, // tổng điểm từng user
          playCount: { $sum: 1 }, // số lượt chơi
        },
      },
      { $sort: { totalPoints: -1 } }, // sắp xếp giảm dần theo điểm
      { $limit: 10 }, // top 10 người chơi
    ]);

    // populate thông tin user
    const playersWithInfo = await User.populate(topPlayers, {
      path: "_id",
      select: "userName email",
    });

    // format trả về
    const result = playersWithInfo.map((p) => ({
      id: p._id._id,
      name: p._id.userName,
      email: p._id.email,
      points: p.totalPoints,
      plays: p.playCount,
    }));

    res.status(200).json(result);
  } catch (error) {
    console.error("Error in getTopPlayers:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
