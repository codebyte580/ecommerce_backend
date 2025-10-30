import express from "express";
import morgan from "morgan";
import cors from "cors";
import { createNewUser, SignIn } from "./handlers/users";
import { protect } from "./modules/auth";
import router from "./router";
const app = express();
const mutler = app.use(morgan("dev"));
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use("/createUser", createNewUser);
app.use("/signin", SignIn);

app.use("/api", router);

export default app;
