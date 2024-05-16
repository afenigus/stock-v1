const express = require("express");
const {
  login,signup,searchUsers,updateUser,deleteUser,getUsers
} = require("../controller/userController");

const router = express.Router();

router.route("/login").post(login)
router.route("/signup").post(signup);
// router
router.route("/").get(getUsers);
router.route("/:id").patch(updateUser).delete(deleteUser);

//   .route("/:id")
//   .get(getLogin)
//   .patch(updateLogin)
//   .delete(deleteLogin);

module.exports = router;
