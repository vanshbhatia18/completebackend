import Router from "express";

import {
  addProduct,
  deleteProduct,
  editProduct,
  getAllProducts,
  handleImageUpload,
} from "../../controllers/admin/product.controller.js";
import { upload } from "../../middlewares/multer.middleware.js";

const router = Router();

router.post("/upload-image", upload.any(), handleImageUpload);
router.post("/add", addProduct);
router.get("/get", getAllProducts);
router.put("/edit/:id", editProduct);
router.delete("/delete/:id", deleteProduct);

export default router;
