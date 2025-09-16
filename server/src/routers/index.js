import authRouter from "./auth.js";
import categoryRouter from "./category.js"; // Thêm .js
import postRouter from "./post.js"; // Thêm .js
import priceRouter from "./price.js"; // Thêm .js
import areaRouter from "./area.js"; // Thêm .js
import provinceRouter from "./province.js"; // Thêm .js
import userRouter from "./user.js"; // Thêm .js

const initRoutes = (app) => {
  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/category", categoryRouter);
  app.use("/api/v1/post", postRouter);
  app.use("/api/v1/price", priceRouter);
  app.use("/api/v1/area", areaRouter);
  app.use("/api/v1/province", provinceRouter);
  app.use("/api/v1/user", userRouter);
  return app.use("/", (req, res) => {
    res.send("server on...");
  });
};

export default initRoutes;
