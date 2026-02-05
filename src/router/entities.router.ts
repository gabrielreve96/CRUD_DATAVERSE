import {Router} from "express"
import { entitiesController } from "../controller/entities.controller";
// import { authMiddleware } from "../middleware/auth";
const routerEntities = Router();

routerEntities.get("/", entitiesController);


export default routerEntities;