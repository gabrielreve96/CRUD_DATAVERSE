import {Router} from "express"
import { entityDataController } from "../controller/entity-data.controller";

const routerEntityData = Router();

routerEntityData.post("/", entityDataController);

export default routerEntityData;