import Router from "express";

import {
  deleteProduct,
  editProduct,
  getAllProducts,
} from "../../controllers/admin/product.controller.js";

const router = Router();

router.get("/get", getAllProducts);
router.put("/edit/:id", editProduct);
router.delete("/delete/:id", deleteProduct);

export default router;
