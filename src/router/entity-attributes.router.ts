import {Router} from "express"
import { entityAttributesController } from "../controller/entity-attributes.controller";

const routerEntityAttributes = Router();

routerEntityAttributes.get("/:entityName", entityAttributesController);

export default routerEntityAttributes;