const express = require("express");
const router = express.Router();
const cors = require("cors");
const {
  adminLogin,
  adminLogout,
  adminSignup,
} = require("../controllers/authControllers");
const { requireAdmin } = require("../middleware/validator");
const {
  serviceList,
  serviceCreate,
  serviceUpdate,
  serviceDelete,
} = require("../controllers/serviceController");

router.post("/admin/signup", adminSignup);
router.post("/admin/login", adminLogin);
router.post("/admin/logout", adminLogout);

router.get("/admin/services/list", serviceList);
router.post("/admin/services/create", requireAdmin, serviceCreate);
router.put("/admin/services/update/:id", requireAdmin, serviceUpdate);
router.delete("/admin/services/delete/:id", requireAdmin, serviceDelete);
module.exports = router;
