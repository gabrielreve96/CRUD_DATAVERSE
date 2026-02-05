import { entityAttributesRepository } from "../repository/entityAttributes.repository";

export const getEntityAttributesService = async (entityName: string) => {
  try {
    const attributes = await entityAttributesRepository(entityName);
    return attributes;
  } catch (error) {
    throw error;
  }
};